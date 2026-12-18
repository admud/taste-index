# Fold, a fictional print fair

Open [poster.html](poster.html) locally. Append `#after` to its address for the redesign. All artwork is inline and the event details are fictional.

| Before | After |
|---|---|
| ![A generic invitation](before.png) | ![The fair name, a print motif and workshop times](after.png) |
| ![Before at 390 pixels](before-mobile.png) | ![After at 390 pixels](after-mobile.png) |

1. “Discover a world of creativity” could promote almost anything. “Small Press Fair” lets a visitor decide if the event is relevant.
2. The description names a concrete activity, zine printing. The line above the heading gives the location and entry price.
3. “See workshop times” predicts the heading that receives keyboard focus. The generic “Learn more” kept the destination a surprise.
4. Two overlapping zine covers show what visitors can make. The date sticker keeps the venue and weekend together. The narrow layout puts the action before the artwork.

Test in a disposable clone with Node and npm. Run `npm install --no-save --package-lock=false playwright`, then `npx playwright install chromium` and `node examples/check.mjs`. Expect six passes. This checks the main landmark, visible headline, overflow and keyboard destination. It does not measure registrations or preference.

## Compare the two versions with the CLI

![Taste Index report showing two designs with identical technical results](audit.png)

Both versions passed all four layout checks at 390 and 1440 pixels. Only the second version tells you what the event is in the headline. For specificity I would give the first version 0/2 and the second 2/2. Both need a separate keyboard test.

To reproduce this result with Node.js 22 and Python 3, run `python3 -m http.server 18763 --bind 127.0.0.1 --directory examples` from the repository root. Leave it running and use another terminal.

```sh
npx playwright@1.63.0 install chromium
npx github:admud/taste-index audit 'http://127.0.0.1:18763/poster.html#before' --compare 'http://127.0.0.1:18763/poster.html#after' --out taste-report-fold
```

Open `taste-report-fold/index.html`, switch between phone and desktop, and score only what you can see. Stop the local server with Ctrl+C.
