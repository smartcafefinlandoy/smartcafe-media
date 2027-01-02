# Software Factory

Internal CI for the static site on `gh-pages` (https://smartcafe.fi). GitHub Pages serves nothing from `.github/`.

## Checks

| Job | What it enforces |
|---|---|
| `lint` | html-validate with a relaxed config; `node --check` on every public `.js` file |
| `static-rules` | No `speechSynthesis`; Lumi clips under `audio/lumi/{en,fi}/{turquoise,pink}/`; official slogan; banned phrases; privacy blocklist; no public `.md` or `REVIEW.md`; store payment labels match `payments.json`; shown drink, customizer, and bag prices match `prices.json` |
| `playwright-smoke` | Chromium and WebKit on `/`, `/app/`, `/store/` in EN and FI; 0 console errors, 0 page errors, 0 failed same-origin requests; no horizontal overflow at 390px and 1440px; `#scv9LumiCorner` hidden at ≤768px and visible at 769px+; runtime speech stub |
| `lumi-api` | POST `/api/lumi-chat` for EN and FI; GET `/api/health`. Non-blocking when the network is down |
| `review` | Posts a review checklist comment on pull requests |
| `verify-and-land` | On push to `gh-pages`, re-runs the suite on that SHA, tags `factory-green`, or reverts to the last green SHA |

## Local run

```bash
cd .github/factory
npm ci
npx playwright install --with-deps chromium webkit
npm run lint
npm run static
npm run prices
npm run smoke
npm run lumi-api
```

## Publish exclusion

There was no existing publish exclusion list in this repository. Factory files stay under `.github/`, which GitHub Pages does not publish. Do not add factory docs at the site root.
