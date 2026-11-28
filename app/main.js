// HearthBudget main — one job: run the site. Read the hash route, render the
// matching page, keep the month picker and the navigation in step, and wire up
// the forms (add a transaction, change a budget, feed a goal, delete a row).

import {
  state, monthsAvailable, monthLabel, categoryById, resetDemo,
  addTransaction, removeTransaction, setBudgetTarget, addToGoal, save,
} from "./store.js";
import { CATEGORIES } from "./data.js";
import {
  dashboardPage, transactionsPage, budgetsPage, goalsPage, reportsPage,
} from "./views.js";

const app = document.getElementById("app");
const monthSelect = document.getElementById("monthSelect");
let currentMonth = monthsAvailable()[0] ?? "2026-11";

function fillMonthPicker() {
  monthSelect.innerHTML = monthsAvailable()
    .map((m) => `<option value="${m}"${m === currentMonth ? " selected" : ""}>${monthLabel(m)}</option>`)
    .join("");
}

function fillCategorySelect(select, includeIncome = false) {
  select.innerHTML = CATEGORIES.map((c) =>
    `<option value="${c.id}">${c.label}</option>`).join("")
    + (includeIncome ? `<option value="income">Income</option>` : "");
}

function route() {
  const hash = location.hash || "#/";
  const page = hash.replace(/^#\//, "").split("/")[0] || "dashboard";
  document.querySelectorAll("[data-nav]").forEach((a) =>
    a.classList.toggle("active", a.dataset.nav === page));

  if (page === "transactions") app.innerHTML = transactionsPage(currentMonth);
  else if (page === "budgets") app.innerHTML = budgetsPage(currentMonth);
  else if (page === "goals") app.innerHTML = goalsPage();
  else if (page === "reports") app.innerHTML = reportsPage();
  else app.innerHTML = dashboardPage(currentMonth);

  wirePage(page);
  window.scrollTo(0, 0);
}

function wirePage(page) {
  if (page === "transactions") {
    fillCategorySelect(document.getElementById("txCategory"));
    const form = document.getElementById("addTx");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      const amount = Number(data.get("amount"));
      const kind = String(data.get("kind"));
      const category = kind === "income" ? "income" : String(data.get("category"));
      addTransaction({
        date: String(data.get("date")),
        label: String(data.get("label")).trim(),
        category, amount, kind,
      });
      currentMonth = String(data.get("date")).slice(0, 7);
      fillMonthPicker();
      route();
    });
    app.querySelectorAll("[data-delete]").forEach((btn) =>
      btn.addEventListener("click", () => {
        removeTransaction(btn.dataset.delete);
        route();
      }));
    const kindSelect = form.querySelector('[name="kind"]');
    const catSelect = document.getElementById("txCategory");
    kindSelect.addEventListener("change", () => {
      catSelect.disabled = kindSelect.value === "income";
    });
  }

  if (page === "budgets") {
    fillCategorySelect(document.getElementById("budgetCategory"));
    const form = document.getElementById("editBudget");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const data = new FormData(form);
      setBudgetTarget(String(data.get("category")), Number(data.get("target")));
      route();
    });
  }

  if (page === "goals") {
    app.querySelectorAll(".add-goal").forEach((form) =>
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const data = new FormData(form);
        addToGoal(form.dataset.goal, Number(data.get("amount")));
        route();
      }));
  }
}

monthSelect.addEventListener("change", () => {
  currentMonth = monthSelect.value;
  route();
});

document.getElementById("resetDemo").addEventListener("click", () => {
  resetDemo();
  currentMonth = monthsAvailable()[0] ?? "2026-11";
  fillMonthPicker();
  route();
});

fillMonthPicker();
window.addEventListener("hashchange", route);
route();
