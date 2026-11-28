// HearthBudget seed data — the Rivera household's own figures.
// One job: hold the starting content (categories, budgets, goals, history,
// transactions) so the site opens with real figures in place.

export const HOUSEHOLD = {
  name: "The Rivera household",
  members: "Maya & Jon, with Leo (9) and Ana (6)",
  currency: "USD",
};

export const CATEGORIES = [
  { id: "housing",    label: "Housing",     color: "#1f6f4a" },
  { id: "groceries",  label: "Groceries",   color: "#c98a1b" },
  { id: "utilities",  label: "Utilities",   color: "#2f5d8a" },
  { id: "transport",  label: "Transport",   color: "#7a5aa0" },
  { id: "dining",     label: "Dining out",  color: "#b3372a" },
  { id: "kids",       label: "Kids & school", color: "#3d8f7a" },
  { id: "health",     label: "Health",      color: "#a34d7e" },
  { id: "fun",        label: "Fun & outings", color: "#5b7f2a" },
  { id: "shopping",   label: "Shopping",    color: "#8a6d3b" },
  { id: "other",      label: "Other",       color: "#6b7280" },
];

export const MONTHLY_INCOME = [
  { id: "inc-salary-maya", label: "Maya — salary (teacher)", amount: 2850 },
  { id: "inc-salary-jon",  label: "Jon — salary (electrician)", amount: 1750 },
  { id: "inc-tutoring",    label: "Maya — weekend tutoring", amount: 250 },
];

// Monthly budget targets per category (the plan for November 2026).
export const BUDGETS = [
  { category: "housing",    target: 1450 },
  { category: "groceries",  target: 720 },
  { category: "utilities",  target: 260 },
  { category: "transport",  target: 310 },
  { category: "dining",     target: 180 },
  { category: "kids",       target: 240 },
  { category: "health",     target: 150 },
  { category: "fun",        target: 160 },
  { category: "shopping",   target: 200 },
  { category: "other",      target: 100 },
];

export const GOALS = [
  { id: "goal-emergency", name: "Emergency fund", target: 6000, saved: 4350,
    note: "Three months of essentials, for peace of mind." },
  { id: "goal-holiday", name: "Summer holiday — coast trip", target: 2400, saved: 1180,
    note: "A week by the sea for all four of us." },
  { id: "goal-laptop", name: "New laptop for Maya", target: 900, saved: 640,
    note: "For lesson planning and the tutoring side work." },
  { id: "goal-roof", name: "Roof repair fund", target: 3200, saved: 850,
    note: "The leak above Leo's room, fixed before winter." },
];

// Income vs spending for the last six months (for the Reports chart).
export const MONTHLY_HISTORY = [
  { month: "2026-06", income: 4720, spent: 4180 },
  { month: "2026-07", income: 4850, spent: 4390 },
  { month: "2026-08", income: 4850, spent: 4610 },
  { month: "2026-09", income: 4850, spent: 4020 },
  { month: "2026-10", income: 4850, spent: 4280 },
  { month: "2026-11", income: 4850, spent: 3014 },
];

// Transactions: November 2026 (the current month, complete) plus a selection
// of October's, so the month comparison has real rows to show.
export const TRANSACTIONS = [
  // November 2026 — income
  { id: "t-nov-01", date: "2026-11-01", label: "Maya — salary", category: "income", amount: 2850, kind: "income" },
  { id: "t-nov-02", date: "2026-11-01", label: "Jon — salary", category: "income", amount: 1750, kind: "income" },
  { id: "t-nov-03", date: "2026-11-07", label: "Weekend tutoring (2 pupils)", category: "income", amount: 120, kind: "income" },
  { id: "t-nov-04", date: "2026-11-14", label: "Weekend tutoring (2 pupils)", category: "income", amount: 130, kind: "income" },
  // November 2026 — spending
  { id: "t-nov-10", date: "2026-11-01", label: "Rent — Maple Street flat", category: "housing", amount: 1250, kind: "expense" },
  { id: "t-nov-11", date: "2026-11-02", label: "GreenMart weekly shop", category: "groceries", amount: 148, kind: "expense" },
  { id: "t-nov-12", date: "2026-11-03", label: "Electricity bill", category: "utilities", amount: 96, kind: "expense" },
  { id: "t-nov-13", date: "2026-11-04", label: "Bus passes — Maya & Jon", category: "transport", amount: 88, kind: "expense" },
  { id: "t-nov-14", date: "2026-11-05", label: "Pizza night with the kids", category: "dining", amount: 42, kind: "expense" },
  { id: "t-nov-15", date: "2026-11-06", label: "Leo's school trip", category: "kids", amount: 65, kind: "expense" },
  { id: "t-nov-16", date: "2026-11-08", label: "GreenMart weekly shop", category: "groceries", amount: 162, kind: "expense" },
  { id: "t-nov-17", date: "2026-11-09", label: "Internet + phone", category: "utilities", amount: 74, kind: "expense" },
  { id: "t-nov-18", date: "2026-11-10", label: "Petrol — Jon's van", category: "transport", amount: 58, kind: "expense" },
  { id: "t-nov-19", date: "2026-11-11", label: "Dentist — Ana's check-up", category: "health", amount: 45, kind: "expense" },
  { id: "t-nov-20", date: "2026-11-12", label: "Cinema — family Saturday", category: "fun", amount: 54, kind: "expense" },
  { id: "t-nov-21", date: "2026-11-15", label: "GreenMart weekly shop", category: "groceries", amount: 139, kind: "expense" },
  { id: "t-nov-22", date: "2026-11-16", label: "Winter coats for Leo & Ana", category: "shopping", amount: 118, kind: "expense" },
  { id: "t-nov-23", date: "2026-11-17", label: "Water bill", category: "utilities", amount: 41, kind: "expense" },
  { id: "t-nov-24", date: "2026-11-18", label: "Pharmacy — vitamins", category: "health", amount: 28, kind: "expense" },
  { id: "t-nov-25", date: "2026-11-19", label: "Lunch out — Jon's workday", category: "dining", amount: 16, kind: "expense" },
  { id: "t-nov-26", date: "2026-11-20", label: "Ana's ballet class (month)", category: "kids", amount: 60, kind: "expense" },
  { id: "t-nov-27", date: "2026-11-21", label: "GreenMart weekly shop", category: "groceries", amount: 155, kind: "expense" },
  { id: "t-nov-28", date: "2026-11-22", label: "Petrol — Jon's van", category: "transport", amount: 52, kind: "expense" },
  { id: "t-nov-29", date: "2026-11-23", label: "Board games for family night", category: "fun", amount: 36, kind: "expense" },
  { id: "t-nov-30", date: "2026-11-24", label: "Takeaway — busy Tuesday", category: "dining", amount: 34, kind: "expense" },
  { id: "t-nov-31", date: "2026-11-25", label: "Leo's football boots", category: "kids", amount: 48, kind: "expense" },
  { id: "t-nov-32", date: "2026-11-26", label: "Home insurance (monthly)", category: "housing", amount: 64, kind: "expense" },
  { id: "t-nov-33", date: "2026-11-27", label: "GreenMart weekly shop", category: "groceries", amount: 141, kind: "expense" },
  // October 2026 — for the month comparison
  { id: "t-oct-01", date: "2026-10-01", label: "Maya — salary", category: "income", amount: 2850, kind: "income" },
  { id: "t-oct-02", date: "2026-10-01", label: "Jon — salary", category: "income", amount: 1750, kind: "income" },
  { id: "t-oct-03", date: "2026-10-03", label: "Rent — Maple Street flat", category: "housing", amount: 1250, kind: "expense" },
  { id: "t-oct-04", date: "2026-10-05", label: "GreenMart weekly shop", category: "groceries", amount: 171, kind: "expense" },
  { id: "t-oct-05", date: "2026-10-07", label: "Electricity bill", category: "utilities", amount: 104, kind: "expense" },
  { id: "t-oct-06", date: "2026-10-11", label: "Car service", category: "transport", amount: 210, kind: "expense" },
  { id: "t-oct-07", date: "2026-10-14", label: "Birthday party — Ana", category: "fun", amount: 96, kind: "expense" },
  { id: "t-oct-08", date: "2026-10-19", label: "GreenMart weekly shop", category: "groceries", amount: 158, kind: "expense" },
  { id: "t-oct-09", date: "2026-10-22", label: "School books — Leo", category: "kids", amount: 74, kind: "expense" },
  { id: "t-oct-10", date: "2026-10-27", label: "New shoes — Jon", category: "shopping", amount: 85, kind: "expense" },
];

export const TIPS = [
  { title: "Pay yourself first", body: "Move money to savings on payday, before spending starts. This month the Riveras set aside $480 the day salaries landed." },
  { title: "One grocery run a week", body: "A fixed weekly shop keeps food spending visible. November's five shops averaged $149 — inside the $720 plan." },
  { title: "Cap the fun money", body: "Fun is budgeted, not banned: $160 a month covers cinema, games and outings without guilt or overspend." },
  { title: "Review on the 1st", body: "Ten minutes on the first of the month — compare last month, adjust one budget, move the leftover to a goal." },
];
