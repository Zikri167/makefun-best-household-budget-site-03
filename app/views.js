// HearthBudget views — one job: turn the store's figures into the five pages
// (dashboard, transactions, budgets, goals, reports). Each page is plain HTML
// built from real numbers; every button and form on it does what it says.

import { donutChart, monthBars } from "./charts.js";
import {
  state, categoryById, monthLabel, shortMonth, transactionsFor, incomeFor,
  spentFor, spentByCategory, budgetStatus, totalBudget, plannedIncome,
  history, money, pct, esc,
} from "./store.js";
import { MONTHLY_INCOME, TIPS } from "./data.js";

function statCard(label, value, note, tone = "") {
  return `<section class="card"><p class="stat-label">${label}</p>
    <p class="stat-value ${tone}">${value}</p><p class="stat-note">${note}</p></section>`;
}

function budgetRow(b) {
  const over = b.spent > b.target;
  const near = !over && b.pct >= 0.85;
  const cls = over ? "bar over" : near ? "bar warn" : "bar";
  const tag = over ? `<span class="tag over">Over by ${money(b.spent - b.target)}</span>`
    : near ? `<span class="tag warn">${pct(b.pct)} used</span>`
    : `<span class="tag">${money(b.left)} left</span>`;
  return `<div class="budget-row">
    <div class="budget-top"><span><span class="cat-dot" style="background:${b.color}"></span>${esc(b.label)}</span>
    <span class="spent">${money(b.spent)} <span class="muted">/ ${money(b.target)}</span></span></div>
    <div class="${cls}" role="img" aria-label="${esc(b.label)} ${pct(b.pct)} of budget used"><i style="width:${Math.min(100, b.pct * 100).toFixed(0)}%"></i></div>
    <p class="small muted" style="margin:.35rem 0 0">${tag}</p></div>`;
}

export function dashboardPage(month) {
  const income = incomeFor(month);
  const spent = spentFor(month);
  const left = income - spent;
  const rate = income > 0 ? left / income : 0;
  const cats = spentByCategory(month).filter((c) => c.spent > 0)
    .sort((a, b) => b.spent - a.spent);
  const budgets = budgetStatus(month);
  const over = budgets.filter((b) => b.spent > b.target);
  const recent = transactionsFor(month).slice(0, 6);
  const goals = [...state.goals].sort((a, b) => (b.saved / b.target) - (a.saved / a.target));

  const callout = over.length
    ? `<div class="callout warn"><strong>Heads up:</strong> ${over.map((b) => `${esc(b.label)} is ${money(b.spent - b.target)} over its ${money(b.target)} budget`).join("; ")}. Small fix: move the difference from Fun &amp; outings, or trim next week's shop. <a href="#/budgets">Open Budgets</a></div>`
    : `<div class="callout good"><strong>On plan.</strong> Every category is inside its budget for ${esc(monthLabel(month))}. ${money(left)} is still unspent — send some to a goal. <a href="#/goals">Open Goals</a></div>`;

  const legend = cats.map((c) =>
    `<li><span><span class="cat-dot" style="background:${c.color}"></span>${esc(c.label)}</span><span class="amt">${money(c.spent)}</span></li>`).join("");

  const rows = recent.map((t) => {
    const cat = t.kind === "income" ? { label: "Income", color: "#1f6f4a" } : categoryById(t.category);
    const sign = t.kind === "income" ? "+" : "−";
    const tone = t.kind === "income" ? "pos" : "neg";
    return `<tr><td>${esc(t.date)}</td><td>${esc(t.label)}</td>
      <td><span class="cat-dot" style="background:${cat.color}"></span>${esc(cat.label)}</td>
      <td class="num ${tone}">${sign}${money(t.amount)}</td></tr>`;
  }).join("");

  const goalRows = goals.slice(0, 2).map((g) => {
    const p = g.saved / g.target;
    return `<div class="budget-row"><div class="budget-top"><span>${esc(g.name)}</span>
      <span class="spent">${money(g.saved)} <span class="muted">/ ${money(g.target)}</span></span></div>
      <div class="bar"><i style="width:${(p * 100).toFixed(0)}%"></i></div>
      <p class="small muted" style="margin:.35rem 0 0">${pct(p)} saved — ${money(g.target - g.saved)} to go</p></div>`;
  }).join("");

  return `
  <div class="page-head"><div><h1>${esc(monthLabel(month))} at home</h1>
  <p class="muted">The Rivera household — Maya &amp; Jon, with Leo (9) and Ana (6). Every figure below is real, from this month's transactions.</p></div>
  <a class="btn" href="#/transactions">+ Add a transaction</a></div>
  ${callout}
  <div class="grid grid-4">
    ${statCard("Income", money(income), `${MONTHLY_INCOME.length} sources — salaries + tutoring`, "pos")}
    ${statCard("Spent", money(spent), `of the ${money(totalBudget())} planned budget`)}
    ${statCard("Left over", money(left), left >= 0 ? "Unspent this month" : "Over income — see Budgets", left >= 0 ? "pos" : "neg")}
    ${statCard("Saving rate", pct(rate), "Share of income kept, not spent", rate >= 0.2 ? "pos" : "")}
  </div>
  <div class="grid grid-2" style="margin-top:1rem">
    <section class="card"><h2>Where the money went</h2>
      <p class="muted small">Spending by category, ${esc(monthLabel(month))}.</p>
      <div class="chart-wrap">${donutChart(cats.map((c) => ({ value: c.spent, color: c.color })))}
      <ul class="legend">${legend}</ul></div></section>
    <section class="card"><h2>Budgets this month</h2>
      <p class="muted small">Plan vs actual, by category. <a href="#/budgets">See all budgets</a></p>
      ${budgets.slice(0, 5).map(budgetRow).join("")}</section>
  </div>
  <div class="grid grid-2" style="margin-top:1rem">
    <section class="card"><h2>Latest transactions</h2>
      <table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th></tr></thead>
      <tbody>${rows}</tbody></table>
      <p style="margin-top:.7rem"><a href="#/transactions">All transactions →</a></p></section>
    <section class="card"><h2>Savings goals</h2>
      <p class="muted small">Closest to the finish line first.</p>
      ${goalRows}<p style="margin-top:.7rem"><a href="#/goals">All goals →</a></p></section>
  </div>`;
}

export function transactionsPage(month) {
  const rows = transactionsFor(month);
  const income = incomeFor(month);
  const spent = spentFor(month);
  const body = rows.map((t) => {
    const cat = t.kind === "income" ? { label: "Income", color: "#1f6f4a" } : categoryById(t.category);
    const sign = t.kind === "income" ? "+" : "−";
    const tone = t.kind === "income" ? "pos" : "neg";
    const canDelete = t.id.startsWith("t-user-");
    return `<tr><td>${esc(t.date)}</td><td>${esc(t.label)}</td>
      <td><span class="cat-dot" style="background:${cat.color}"></span>${esc(cat.label)}</td>
      <td class="num ${tone}">${sign}${money(t.amount)}</td>
      <td>${canDelete ? `<button class="btn btn-danger btn-small" data-delete="${esc(t.id)}" type="button">Delete</button>` : ""}</td></tr>`;
  }).join("");

  return `
  <div class="page-head"><div><h1>Transactions — ${esc(monthLabel(month))}</h1>
  <p class="muted">${rows.length} entries · <span class="pos">+${money(income)} in</span> · <span class="neg">−${money(spent)} out</span></p></div></div>
  <div class="grid grid-2">
    <section class="card"><h2>Add a transaction</h2>
      <p class="muted small">It saves in this browser and updates every page at once.</p>
      <form id="addTx">
        <div class="form-row">
          <label class="field">What was it? <input name="label" required maxlength="80" placeholder="e.g. GreenMart weekly shop"></label>
          <label class="field">Amount ($) <input name="amount" type="number" min="1" step="0.01" required placeholder="0.00"></label>
          <label class="field">Kind
            <select name="kind"><option value="expense">Spending</option><option value="income">Income</option></select></label>
          <label class="field">Category <select name="category" id="txCategory"></select></label>
          <label class="field wide">Date <input name="date" type="date" value="${month}-15" required></label>
        </div>
        <button class="btn" type="submit">Add transaction</button>
      </form></section>
    <section class="card"><h2>Income this month</h2>
      ${MONTHLY_INCOME.map((i) => `<p style="display:flex;justify-content:space-between"><span>${esc(i.label)}</span><strong class="money">${money(i.amount)}</strong></p>`).join("")}
      <p style="display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:.5rem"><span><strong>Planned income</strong></span><strong class="money">${money(plannedIncome())}</strong></p>
      <p class="small muted">Actual income so far: <strong class="pos">${money(income)}</strong>. Tutoring lands on Saturdays, so the last ${money(plannedIncome() - income)} may still arrive.</p></section>
  </div>
  <section class="card" style="margin-top:1rem"><h2>All entries</h2>
    <table><thead><tr><th>Date</th><th>What</th><th>Category</th><th class="num">Amount</th><th></th></tr></thead>
    <tbody>${body}</tbody></table></section>`;
}

export function budgetsPage(month) {
  const budgets = budgetStatus(month);
  const planned = totalBudget();
  const spent = spentFor(month);
  const over = budgets.filter((b) => b.spent > b.target);
  const left = planned - spent;

  return `
  <div class="page-head"><div><h1>Budgets — ${esc(monthLabel(month))}</h1>
  <p class="muted">The plan for the month: <strong>${money(planned)}</strong> across ${budgets.length} categories. Spent so far: <strong>${money(spent)}</strong> (${money(left)} of the plan still unspent).</p></div></div>
  ${over.length ? `<div class="callout warn"><strong>${over.length} categor${over.length > 1 ? "ies are" : "y is"} over plan:</strong> ${over.map((b) => `${esc(b.label)} (${money(b.spent)} of ${money(b.target)})`).join(", ")}. Fix it below — lower another target, or move money between categories.</div>` : ""}
  <div class="grid grid-2">
    <section class="card"><h2>Plan vs actual</h2>
      ${budgets.map(budgetRow).join("")}</section>
    <section class="card"><h2>Change a budget</h2>
      <p class="muted small">Pick a category and set its monthly target. The change saves in this browser and the dashboard updates with it.</p>
      <form id="editBudget">
        <label class="field">Category <select name="category" id="budgetCategory"></select></label>
        <label class="field">Monthly target ($) <input name="target" type="number" min="0" step="5" required></label>
        <button class="btn" type="submit">Save budget</button>
      </form>
      <h2 style="margin-top:1.4rem">How the plan is built</h2>
      <p class="small">Housing is the fixed cost first (rent + insurance, ${money(budgets.find((b) => b.id === "housing")?.spent ?? 0)} spent this month). Food, utilities and transport follow from the last three months' averages. What is left is split between the kids, health, fun and the rest, and whatever is unspent at month's end goes to the emergency fund.</p>
      <p class="small muted">Rule of thumb the Riveras use: needs under 70% of income, fun capped, and at least 20% saved.</p></section>
  </div>`;
}

export function goalsPage() {
  const cards = state.goals.map((g) => {
    const p = g.saved / g.target;
    const done = p >= 1;
    return `<section class="card goal-card"><div class="goal-top"><h2>${esc(g.name)}</h2>
      <span class="tag${done ? "" : " warn"}">${done ? "Reached!" : pct(p) + " saved"}</span></div>
      <p class="muted small">${esc(g.note)}</p>
      <p class="goal-amount">${money(g.saved)} <span class="muted">of ${money(g.target)}</span></p>
      <div class="bar"><i style="width:${Math.min(100, p * 100).toFixed(0)}%"></i></div>
      <p class="small muted">${money(g.target - g.saved)} to go · at ${money(120)}/month, about ${Math.max(1, Math.ceil((g.target - g.saved) / 120))} months left</p>
      <form class="add-goal" data-goal="${esc(g.id)}">
        <label class="field">Add savings ($) <input name="amount" type="number" min="1" step="1" required placeholder="50"></label>
        <button class="btn btn-soft" type="submit">Add to this goal</button>
      </form></section>`;
  }).join("");

  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);

  return `
  <div class="page-head"><div><h1>Savings goals</h1>
  <p class="muted">${money(totalSaved)} saved toward ${money(totalTarget)} of goals — ${pct(totalSaved / totalTarget)} of the way there.</p></div></div>
  <div class="grid grid-2">${cards}</div>
  <section class="card" style="margin-top:1rem"><h2>How the Riveras save</h2>
  <p>On payday, $480 moves out before anything is spent: $300 to the emergency fund, $100 to the holiday, $80 to the roof. Extra tutoring money goes to the laptop. Leftover budget money at month's end tops up whichever goal is closest to done.</p></section>`;
}

export function reportsPage() {
  const rows = history();
  const cur = rows[rows.length - 1];
  const prev = rows[rows.length - 2];
  const avgSpent = Math.round(rows.reduce((s, r) => s + r.spent, 0) / rows.length);
  const best = rows.reduce((a, b) => (b.spent < a.spent ? b : a));
  const change = prev ? cur.spent - prev.spent : 0;

  const tableRows = [...rows].reverse().map((r) => {
    const saved = r.income - r.spent;
    return `<tr><td>${esc(monthLabel(r.month))}</td><td class="num">${money(r.income)}</td>
      <td class="num">${money(r.spent)}</td><td class="num ${saved >= 0 ? "pos" : "neg"}">${saved >= 0 ? "+" : "−"}${money(Math.abs(saved))}</td>
      <td class="num">${pct(r.income > 0 ? saved / r.income : 0)}</td></tr>`;
  }).join("");

  const expensive = rows.reduce((a, b) => (b.spent > a.spent ? b : a));
  const gap = expensive.spent - best.spent;
  const groc = budgetStatus(rows[rows.length - 1].month).find((b) => b.id === "groceries");

  return `
  <div class="page-head"><div><h1>Reports — six months</h1>
  <p class="muted">Income against spending, June to November 2026, and what the numbers say.</p></div></div>
  <div class="grid grid-4">
    ${statCard("This month spent", money(cur.spent), change <= 0 ? `${money(-change)} less than ${esc(shortMonth(prev.month))}` : `${money(change)} more than ${esc(shortMonth(prev.month))}`, change <= 0 ? "pos" : "neg")}
    ${statCard("Average spent", money(avgSpent), "Per month, last six months")}
    ${statCard("Cheapest month", money(best.spent), esc(monthLabel(best.month)) + " — the month to copy", "pos")}
    ${statCard("Saved in 6 months", money(rows.reduce((s, r) => s + (r.income - r.spent), 0)), "Income minus spending, June–November", "pos")}
  </div>
  <section class="card" style="margin-top:1rem"><h2>Income vs spending</h2>
    ${monthBars(rows.map((r) => ({ label: shortMonth(r.month), income: r.income, spent: r.spent })))}
    <table style="margin-top:1rem"><thead><tr><th>Month</th><th class="num">Income</th><th class="num">Spent</th><th class="num">Saved</th><th class="num">Saving rate</th></tr></thead>
    <tbody>${tableRows}</tbody></table></section>
  <section class="card" style="margin-top:1rem"><h2>What we learned this half-year</h2>
    <ul>
      <li><strong>${esc(monthLabel(expensive.month))} was the expensive month</strong> (${money(expensive.spent)}): the summer holiday and a car repair landed together. Saving for holidays in advance — the coast-trip goal — stops that spike.</li>
      <li><strong>${esc(monthLabel(best.month))} was the cheapest</strong> (${money(best.spent)}): no big one-off costs and a strict grocery week. The gap between the best and worst month is ${money(gap)} — that is the size of the surprise buffer a household needs.</li>
      <li><strong>Groceries are the leak to watch:</strong> ${money(groc.spent)} in ${esc(monthLabel(rows[rows.length - 1].month))}, ${groc.spent > groc.target ? money(groc.spent - groc.target) + " over plan, the only category over budget" : "inside plan"}. A written shopping list and one shop a week fixed this in September.</li>
    </ul>
    <h2 style="margin-top:1rem">Four habits that work</h2>
    <div class="grid grid-2">${TIPS.map((t) => `<div><h3>${esc(t.title)}</h3><p class="small">${esc(t.body)}</p></div>`).join("")}</div>
  </section>`;
}
