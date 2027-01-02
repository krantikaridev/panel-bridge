# Vision

DRAFT. This file is the acceptance test for every change. Status, stories and dates do not live here. It becomes the project's test only once the maintainer approves it.

## Why this exists

panel-bridge lets one reader follow Korean webtoons and Japanese manga in English on the official site, in their own browser, on the day a chapter comes out, for free.

## Principles

- Reuse trained open-source models for finding, reading and translating text. Build only the gap: the site adapters, joining text across cut boundaries of a long strip, and keeping names consistent across a series.
- Client-side and local only: the extension reads images the page already loaded and sends them to a service on the reader's own machine. No rehosting, no scraping farm, no paywall or login bypass.
- Zero new spend: local models first, free tiers as overflow, never a paid API.
- Progress is measured on a saved test set (region labels only, no publisher images in git), never claimed.

## Non-goals

- Series that already have same-day official English.
- A hand-written bubble detector.
- Publishing or sharing translated pages.

## The test

A change aligns when it moves the current milestone's outcome forward, stays inside the principles above, and an agent can verify it from the repository.
A change should be resisted when it widens that outcome, adds a publisher image or a paid dependency, or adds a second source for a fact this file already owns.
