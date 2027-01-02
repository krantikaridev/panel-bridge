# Roadmap

Milestone order only. Status, stories, questions and dates live in the issue tracker, not in this file.

## MVP outcome

The reader opens a new Korean webtoon chapter on Naver in Chrome and reads it in English, with no manual steps and nothing paid.

| # | Milestone | What it proves |
|---|---|---|
| M0 | Quality ceiling check | Existing open-source translators (Comic Translate, Koharu) on saved chapters give English the reader would happily read; a 20-cut test set with every text region listed exists (labels only). |
| M1 | Local service | On the reader's Mac, a page image goes in and text boxes, original text and English come out; a script turns a whole chapter into a local reader with English overlays. |
| M2 | Naver extension | A Manifest V3 extension shows English boxes on the live Naver page as the reader scrolls, cached, with a toggle back to the original. |
| M3 | Quality pass | Text across cut boundaries is joined, character names stay consistent per series, translation sees the chapter's earlier lines. |
| M4 | Japanese site adapter | One Japanese site with no same-day English works, including canvas pages read from a tab screenshot. |
| M5 | KakaoPage adapter | A second Korean site works, if M2 to M4 held up. |

Each milestone passes only when the reader's own test read passes; the next starts after that. Every adapter gets the rights and login check before it is switched on.
