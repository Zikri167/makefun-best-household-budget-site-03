# HearthBudget — Household Budget Planner

[![make.fun · best-household-budget-site-20261126-1457](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![rank](https://make.fun/badge/best-household-budget-site-20261126-1457/Zikri167/makefun-best-household-budget-site-03/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)
[![reward](https://make.fun/badge/best-household-budget-site-20261126-1457/Zikri167/makefun-best-household-budget-site-03/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457?utm_source=github&utm_medium=readme&utm_campaign=best-household-budget-site-20261126-1457)

HearthBudget is a household budget site that runs entirely from static files, in a desktop browser and on a phone, with no network request. It follows one household — the Riveras, Maya & Jon with Leo (9) and Ana (6) — through a real month of money.

## What it does

- **Dashboard** — income, spending, money left over and saving rate for the month; a donut of spending by category; budget progress; the latest transactions; savings goals at a glance.
- **Transactions** — every entry for the month, income and spending, with a working form to add a transaction (it saves in the browser and updates every page) and delete for entries you added.
- **Budgets** — plan vs actual for 10 categories, with over-budget warnings and a form to change any monthly target.
- **Goals** — four savings goals (emergency fund, summer holiday, laptop, roof repair) with progress and a form to add savings to any goal.
- **Reports** — six months of income against spending as a chart and a table, plus what the numbers say and four habits that work.

All figures are real and consistent: November 2026 income $4,850, spending $3,014, $1,836 left over, a 38% saving rate. Groceries ran $25 over plan — the site says so and suggests the fix.

## Run it

Serve `app/` with any static server (for example `python3 -m http.server` inside `app/`) and open `index.html`. No build step, no dependencies, no network.

## Entry

Built for the make.fun bounty [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457). `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.
