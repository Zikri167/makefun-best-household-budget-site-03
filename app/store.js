// HearthBudget store — one job: keep the household's figures, remember edits
// in this browser (localStorage), and answer simple questions about a month:
// income, spending, per-category totals, and what is left.

import {
  TRANSACTIONS, BUDGETS, GOALS, MONTHLY_INCOME, MONTHLY_HISTORY, CATEGORIES,
} from "./data.js";

const STORAGE_KEY = "hearthbudget-v1";

function loadSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function seedState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    budgets: BUDGETS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
  };
}

export const state = loadSaved() ?? seedState();

export function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* private mode */ }
}

export function resetDemo() {
  const fresh = seedState();
  state.transactions = fresh.transactions;
  state.budgets = fresh.budgets;
  state.goals = fresh.goals;
  save();
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) ?? { id, label: id, color: "#6b7280" };
}

export function monthLabel(ym) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

export function shortMonth(ym) {
  const [y, m] = ym.split("-").map(Number);
  return new Date(y, m - 1, 1).toLocaleDateString("en-US", { month: "short" });
}

export function monthsAvailable() {
  const set = new Set(state.transactions.map((t) => t.date.slice(0, 7)));
  return [...set].sort().reverse();
}

export function transactionsFor(month) {
  return state.transactions
    .filter((t) => t.date.startsWith(month))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function incomeFor(month) {
  return transactionsFor(month)
    .filter((t) => t.kind === "income")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function spentFor(month) {
  return transactionsFor(month)
    .filter((t) => t.kind === "expense")
    .reduce((sum, t) => sum + t.amount, 0);
}

export function spentByCategory(month) {
  const totals = new Map(CATEGORIES.map((c) => [c.id, 0]));
  for (const t of transactionsFor(month)) {
    if (t.kind === "expense" && totals.has(t.category)) {
      totals.set(t.category, totals.get(t.category) + t.amount);
    }
  }
  return CATEGORIES.map((c) => ({ ...c, spent: totals.get(c.id) ?? 0 }));
}

export function budgetStatus(month) {
  const spent = new Map(spentByCategory(month).map((c) => [c.id, c.spent]));
  return state.budgets.map((b) => {
    const cat = categoryById(b.category);
    const used = spent.get(b.category) ?? 0;
    return { ...cat, target: b.target, spent: used, left: b.target - used,
      pct: b.target > 0 ? used / b.target : 0 };
  });
}

export function totalBudget() {
  return state.budgets.reduce((sum, b) => sum + b.target, 0);
}

export function plannedIncome() {
  return MONTHLY_INCOME.reduce((sum, i) => sum + i.amount, 0);
}

export function history() {
  // Keep the six-month history honest: the current month's row follows the
  // transactions actually on file; earlier months are the recorded totals.
  const current = monthsAvailable()[0];
  return MONTHLY_HISTORY.map((row) =>
    row.month === current
      ? { ...row, income: incomeFor(current), spent: spentFor(current) }
      : row);
}

export function addTransaction(tx) {
  state.transactions.push({ id: `t-user-${Date.now()}`, ...tx });
  save();
}

export function removeTransaction(id) {
  const i = state.transactions.findIndex((t) => t.id === id);
  if (i >= 0) { state.transactions.splice(i, 1); save(); }
}

export function setBudgetTarget(category, target) {
  const b = state.budgets.find((x) => x.category === category);
  if (b) { b.target = Math.max(0, Math.round(target)); save(); }
}

export function addToGoal(id, amount) {
  const g = state.goals.find((x) => x.id === id);
  if (g) { g.saved = Math.min(g.target, g.saved + amount); save(); }
}

export function money(n) {
  return "$" + Math.round(n).toLocaleString("en-US");
}

export function moneyExact(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

export function pct(n) {
  return Math.round(n * 100) + "%";
}

export function esc(s) {
  return String(s).replace(/[&<>"']/g, (ch) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}
