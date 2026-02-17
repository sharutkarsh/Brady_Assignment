# EPEX SPOT Market Data Scraper (Playwright)

## Prerequisites
- Node.js 18+ and npm.
- Browsers installed for Playwright (run once): `npx playwright install`

## Install
```bash
npm ci
```

## Run the suite
```bash
npx playwright test tests/epex.spec.ts
```
- Add `--headed` to watch the browser, or `--reporter=list` for a lighter log.

## Where results are saved
- The test writes CSVs to `tests/CSV Scrapped data results/market_results_<YYYY-MM-DD>.csv`.
- The date is chosen randomly from the last year at runtime.

## View reports
- After a run: `npx playwright show-report`
- HTML reports live in `playwright-report/` (automatically overwritten per run).
