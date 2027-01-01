// Pure bare-text (type 4) finder. No I/O, unit-testable on fixture crops.
import type { Raster, Pt } from "../../marker/bubbles.ts";
import { luma, chroma, px, pip } from "./preprocess.mts";
import type { Detection } from "./types.mts";

function covered(x: number, y: number, polys: Pt[][]) {
  for (const p of polys) if (pip(p, x, y)) return true;
  return false;
}

// Type 4: achromatic glyph strokes (black or white text) outside any balloon.
// Dropped the colourful-neighbourhood gate so monochrome / black-and-white pages
// (typical Korean webtoon) are covered. Glyph components are merged into text
// boxes; nearby boxes that form a larger rectangular region are promoted to a
// single caption/panel box (still type 4).
export function detectBareText(img: Raster, balloonPolys: Pt[][]): Detection[] {
  const { width: W, height: H } = img;
  const strong = new Uint8Array(W * H);
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const { r, g, b } = px(img, x, y);
      const L = luma(r, g, b), C = chroma(r, g, b);
      const achromatic = C < 45;
      if (achromatic && (L < 30 || L > 220) && !covered(x, y, balloonPolys)) strong[y * W + x] = 1;
    }

  // dilate to merge glyph runs into utterances. Horizontal reach is wide (letter/line
  // spacing), vertical reach is tighter so separate stacked bubbles stay distinct.
  const dil = new Uint8Array(W * H);
  const rx = 7, ry = 4;
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      if (!strong[y * W + x]) continue;
      for (let dy = -ry; dy <= ry; dy++)
        for (let dx = -rx; dx <= rx; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy < 0 || xx < 0 || yy >= H || xx >= W) continue;
          dil[yy * W + xx] = 1;
        }
    }

  const seen = new Uint8Array(W * H);
  const raw: { sx0: number; sy0: number; sx1: number; sy1: number; glyph: number }[] = [];
  const stack: number[] = [];
  for (let i = 0; i < dil.length; i++) {
    if (!dil[i] || seen[i]) continue;
    seen[i] = 1; stack.push(i);
    let minX = W, minY = H, maxX = 0, maxY = 0, area = 0, glyph = 0;
    let sx0 = W, sy0 = H, sx1 = 0, sy1 = 0;
    while (stack.length) {
      const p = stack.pop()!; area++;
      const x = p % W, y = (p / W) | 0;
      if (x < minX) minX = x; if (y < minY) minY = y;
      if (x > maxX) maxX = x; if (y > maxY) maxY = y;
      if (strong[p]) {
        glyph++;
        if (x < sx0) sx0 = x; if (y < sy0) sy0 = y;
        if (x > sx1) sx1 = x; if (y > sy1) sy1 = y;
      }
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const yy = y + dy, xx = x + dx;
          if (yy < 0 || xx < 0 || yy >= H || xx >= W) continue;
          const q = yy * W + xx;
          if (dil[q] && !seen[q]) { seen[q] = 1; stack.push(q); }
        }
    }
    const sw = sx1 - sx0, sh = sy1 - sy0;
    if (area < 60 || glyph < 30) continue;
    if (sw < 30 || sh < 8 || sh > 150) continue;
    if (sw / sh < 1.1) continue;
    if (sw > W * 0.95 || sh > H * 0.6) continue;
    const fill = glyph / Math.max(1, sw * sh);
    if (fill > 0.82 || fill < 0.04) continue;
    let cols = 0, prevIn = false;
    for (let x = sx0; x <= sx1; x++) {
      let any = false;
      for (let y = sy0; y <= sy1; y += 2) if (strong[y * W + x]) { any = true; break; }
      if (any && !prevIn) cols++;
      prevIn = any;
    }
    if (cols < 2) continue;
    raw.push({ sx0, sy0, sx1, sy1, glyph });
  }

  // Merge nearby raw text boxes into caption/panel boxes when they form a larger
  // rectangular region (system UI / narration panels that were previously shredded).
  const merged: typeof raw = [];
  const used = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) {
    if (used[i]) continue;
    let box = { ...raw[i] };
    used[i] = 1;
    let changed = true;
    while (changed) {
      changed = false;
      for (let j = 0; j < raw.length; j++) {
        if (used[j]) continue;
        const o = raw[j];
        const gapX = Math.max(0, Math.max(box.sx0, o.sx0) - Math.min(box.sx1, o.sx1));
        const gapY = Math.max(0, Math.max(box.sy0, o.sy0) - Math.min(box.sy1, o.sy1));
        const maxGap = 28;
        if (gapX < maxGap && gapY < maxGap && Math.abs((box.sy0 + box.sy1) / 2 - (o.sy0 + o.sy1) / 2) < 60) {
          box.sx0 = Math.min(box.sx0, o.sx0);
          box.sy0 = Math.min(box.sy0, o.sy0);
          box.sx1 = Math.max(box.sx1, o.sx1);
          box.sy1 = Math.max(box.sy1, o.sy1);
          box.glyph += o.glyph;
          used[j] = 1;
          changed = true;
        }
      }
    }
    merged.push(box);
  }

  const out: Detection[] = [];
  for (const b of merged) {
    const sw = b.sx1 - b.sx0, sh = b.sy1 - b.sy0;
    if (sw < 40 || sh < 12) continue;
    const poly: Pt[] = [
      [b.sx0, b.sy0], [b.sx1, b.sy0], [b.sx1, b.sy1], [b.sx0, b.sy1],
    ];
    out.push({ type: 4, polygon: poly, bbox: { x: b.sx0, y: b.sy0, w: sw, h: sh } });
  }
  return out;
}
