# Hearth Budget — Household Budget Site

[![Competition](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Alf212/hearth-budget-household-site/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![Reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Alf212/hearth-budget-household-site/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

An entry for make.fun's ["Make the best household budget site"](https://make.fun/bounty/best-household-budget-site-20261126-1457) bounty. Built for Ryan Setiawan's make.fun account @alf212 — referral: https://make.fun/r/kmy1mbgw

**Hearth Budget** is a complete, working household budget for one family and one month — the Hartleys, November 2026 — as static files with no build step and no network:

- **Overview**: five live summary cards (income, spent, left in the pot, savings rate, projected month-end spend at the current daily rate), a per-category budget-bar breakdown against the plan, a drawn bar chart of plan vs spent, and the month's income itemised.
- **Transactions**: 26 real transactions, plus a working **add-transaction form** and per-row **delete** — every figure on every page (cards, bars, chart, totals) is recomputed from the ledger, so an edit anywhere updates everywhere.
- **Bills**: the month's eight bills with due dates and paid/due status, paid and still-to-pay totals.
- **Savings goals**: three goals with progress bars and an honest "at £200/month, about N more months" projection.

All figures are internally consistent — the category totals are the transactions, the bills match their categories, and the savings transfer funds the goals.

## Run it

`node serve.ts` serves `app/` at http://localhost:8080, on desktop and phone sizes. Hash routes: `#/` overview, `#/transactions`, `#/bills`, `#/goals`.

## Layout

- `app/index.html` — the page shell and navigation
- `app/data.js` — the ledger: income, categories, transactions, bills, goals, and the totals every view uses
- `app/views.js` — the four views and the chart
- `app/main.js` — routing and control wiring
- `app/style.css` — the styling
- `main.ts` — hands the site in: copies `app/` and `screenshots/` to the output and writes `dossier.json` with the vendored make.fun library (`vendor/makefun-frontend.ts`, from the competition kit, as is `serve.ts`)
- `screenshots/` — three renders of the site itself in headless Chrome: the overview, the transactions page with its working form, and the goals page at a phone's size

## License

MIT — see `LICENSE`.
