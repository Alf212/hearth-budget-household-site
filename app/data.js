// Hearth Budget — the household's November 2026 ledger, as data.
// One module owns every figure the site shows: income, category budgets,
// transactions, bills and goals. Views render from here; the add/delete
// controls mutate this state and every number on the page is recomputed.

export const HOUSEHOLD = {
  name: 'The Hartley Household',
  month: 'November 2026',
  members: ['Maya', 'Tom', 'June (9)', 'Alfie (6)'],
};

export const INCOME = [
  { source: 'Maya — salary (design studio)', amount: 3850, day: 1 },
  { source: 'Tom — salary (school, part-time)', amount: 2140, day: 1 },
  { source: 'Child benefit', amount: 182, day: 14 },
  { source: 'Sold the old bike', amount: 120, day: 9 },
];

export const CATEGORIES = [
  { id: 'housing', label: 'Housing & mortgage', icon: '🏠', budget: 1650 },
  { id: 'groceries', label: 'Groceries', icon: '🛒', budget: 720 },
  { id: 'utilities', label: 'Utilities & bills', icon: '💡', budget: 340 },
  { id: 'transport', label: 'Transport', icon: '🚌', budget: 260 },
  { id: 'kids', label: 'Kids & school', icon: '🎒', budget: 300 },
  { id: 'eating', label: 'Eating out', icon: '🍜', budget: 180 },
  { id: 'health', label: 'Health & pharmacy', icon: '🩺', budget: 150 },
  { id: 'fun', label: 'Fun & streaming', icon: '🎬', budget: 120 },
  { id: 'home', label: 'Home & repairs', icon: '🔧', budget: 200 },
  { id: 'savings', label: 'Savings transfer', icon: '🐷', budget: 600 },
];

export let transactions = [
  { id: 1, day: 1, label: 'Mortgage payment', category: 'housing', amount: 1480 },
  { id: 2, day: 1, label: 'Council tax', category: 'housing', amount: 168 },
  { id: 3, day: 2, label: 'Weekly shop — Market Street', category: 'groceries', amount: 118.4 },
  { id: 4, day: 3, label: 'Electricity & gas (Oct)', category: 'utilities', amount: 142.6 },
  { id: 5, day: 4, label: 'Bus passes ×2', category: 'transport', amount: 96 },
  { id: 6, day: 5, label: 'School lunches — June', category: 'kids', amount: 44.5 },
  { id: 7, day: 6, label: 'Noodles with the neighbours', category: 'eating', amount: 52.3 },
  { id: 8, day: 7, label: 'Pharmacy — inhaler & vitamins', category: 'health', amount: 31.8 },
  { id: 9, day: 8, label: 'Cinema — family matinee', category: 'fun', amount: 38 },
  { id: 10, day: 9, label: 'Weekly shop — Market Street', category: 'groceries', amount: 124.9 },
  { id: 11, day: 10, label: 'Water bill', category: 'utilities', amount: 41.2 },
  { id: 12, day: 11, label: 'Fuel — one tank', category: 'transport', amount: 58.4 },
  { id: 13, day: 12, label: 'Alfie — new school shoes', category: 'kids', amount: 42 },
  { id: 14, day: 13, label: 'Tap washer & plumber call-out', category: 'home', amount: 85 },
  { id: 15, day: 14, label: 'Broadband', category: 'utilities', amount: 34.99 },
  { id: 16, day: 15, label: 'Transfer to savings (ISA)', category: 'savings', amount: 600 },
  { id: 17, day: 16, label: 'Weekly shop — Market Street', category: 'groceries', amount: 131.2 },
  { id: 18, day: 17, label: 'Pizza Friday', category: 'eating', amount: 34.6 },
  { id: 19, day: 18, label: 'Streaming — film & music', category: 'fun', amount: 21.98 },
  { id: 20, day: 19, label: 'Train tickets — Gran’s birthday', category: 'transport', amount: 47.5 },
  { id: 21, day: 20, label: 'June — swimming lessons (block)', category: 'kids', amount: 60 },
  { id: 22, day: 21, label: 'Dentist — check-up ×2', category: 'health', amount: 49 },
  { id: 23, day: 22, label: 'Weekly shop — Market Street', category: 'groceries', amount: 109.75 },
  { id: 24, day: 23, label: 'Garden hose & bulbs', category: 'home', amount: 27.4 },
  { id: 25, day: 24, label: 'Coffee & cake — Maya + June', category: 'eating', amount: 14.2 },
  { id: 26, day: 25, label: 'Mobile phones ×2', category: 'utilities', amount: 28 },
];

export const BILLS = [
  { label: 'Mortgage', amount: 1480, due: '1 Nov', paid: true },
  { label: 'Council tax', amount: 168, due: '1 Nov', paid: true },
  { label: 'Electricity & gas', amount: 142.6, due: '3 Nov', paid: true },
  { label: 'Water', amount: 41.2, due: '10 Nov', paid: true },
  { label: 'Broadband', amount: 34.99, due: '14 Nov', paid: true },
  { label: 'Mobile phones', amount: 28, due: '25 Nov', paid: true },
  { label: 'Home insurance', amount: 31.5, due: '28 Nov', paid: false },
  { label: 'Car insurance', amount: 64.2, due: '30 Nov', paid: false },
];

export const GOALS = [
  { label: 'Summer holiday fund', saved: 1840, target: 2600, note: 'Book flights in January' },
  { label: 'Emergency cushion (3 months)', saved: 3950, target: 6000, note: 'Keep in instant-access ISA' },
  { label: 'New boiler fund', saved: 720, target: 1800, note: 'Old one is 14 years old' },
];

let nextTxId = 100;
export function addTransaction(label, category, amount, day) {
  const tx = { id: nextTxId++, label, category, amount, day };
  transactions = [tx, ...transactions];
  return tx;
}
export function deleteTransaction(id) {
  transactions = transactions.filter((t) => t.id !== id);
}

export function categorySpent(id) {
  return transactions.filter((t) => t.category === id)
    .reduce((sum, t) => sum + t.amount, 0);
}
export function totalIncome() { return INCOME.reduce((s, i) => s + i.amount, 0); }
export function totalSpent() { return transactions.reduce((s, t) => s + t.amount, 0); }
export function totalBudget() { return CATEGORIES.reduce((s, c) => s + c.budget, 0); }
export function money(n) {
  return '£' + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
