// Hearth Budget — the four views. Each returns the HTML for one page of
// the site; main.js swaps them in on navigation and wires their controls.
// Every figure comes from data.js, so adding a transaction re-renders the
// summary cards, the category bars, the chart and the table together.

import {
  HOUSEHOLD, INCOME, CATEGORIES, BILLS, GOALS, transactions,
  categorySpent, totalIncome, totalSpent, totalBudget, money,
} from './data.js';

const catLabel = (id) => (CATEGORIES.find((c) => c.id === id) || {}).label || id;
const catIcon = (id) => (CATEGORIES.find((c) => c.id === id) || {}).icon || '•';

export function summaryCards() {
  const income = totalIncome(), spent = totalSpent();
  const left = income - spent;
  const rate = Math.round((categorySpent('savings') / income) * 100);
  const dayOfMonth = 25, daysInMonth = 30;
  const dailyAvg = spent / dayOfMonth;
  const projected = Math.round(dailyAvg * daysInMonth);
  return `<section class="cards">
    <div class="card"><h3>Income — ${HOUSEHOLD.month.split(' ')[0]}</h3>
      <p class="big">${money(income)}</p><p class="sub">${INCOME.length} payments in</p></div>
    <div class="card"><h3>Spent so far</h3><p class="big">${money(spent)}</p>
      <p class="sub">of ${money(totalBudget())} planned</p></div>
    <div class="card ${left < 300 ? 'warn' : ''}"><h3>Left in the pot</h3>
      <p class="big">${money(left)}</p><p class="sub">5 days of the month to go</p></div>
    <div class="card"><h3>Savings rate</h3><p class="big">${rate}%</p>
      <p class="sub">${money(categorySpent('savings'))} moved to savings</p></div>
    <div class="card"><h3>Projected month-end</h3><p class="big">${money(projected)}</p>
      <p class="sub">at ${money(dailyAvg)}/day so far</p></div>
  </section>`;
}

export function categoryBars() {
  const rows = CATEGORIES.map((c) => {
    const spent = categorySpent(c.id);
    const pct = Math.min(100, Math.round((spent / c.budget) * 100));
    const cls = spent > c.budget ? 'over' : pct > 85 ? 'close' : '';
    const note = spent > c.budget
      ? `${money(spent - c.budget)} over` : `${money(c.budget - spent)} left`;
    return `<div class="catrow">
      <span class="catname">${c.icon} ${c.label}</span>
      <span class="bar"><span class="fill ${cls}" style="width:${pct}%"></span></span>
      <span class="catamt">${money(spent)} / ${money(c.budget)}</span>
      <span class="catnote ${cls}">${note}</span></div>`;
  }).join('');
  return `<section class="panel"><h2>Where the money went — by category</h2>${rows}
    <p class="fineprint">Bars fill against the month's plan. A red bar means the category is over budget.</p></section>`;
}

export function overviewView() {
  return `${summaryCards()}
  <div class="cols">
    ${categoryBars()}
    <section class="panel"><h2>Spending by category (chart)</h2>
      <canvas id="chart" width="520" height="300" aria-label="Bar chart of spending per category"></canvas>
      <h2 class="mt">Income this month</h2>
      ${INCOME.map((i) => `<p class="line"><span>${i.source}</span><b>${money(i.amount)}</b></p>`).join('')}
      <p class="line total"><span>Total income</span><b>${money(totalIncome())}</b></p>
    </section>
  </div>`;
}

export function transactionsView() {
  const rows = [...transactions].sort((a, b) => b.day - a.day || b.id - a.id).map((t) =>
    `<tr><td>${t.day} Nov</td><td>${t.label}</td><td>${catIcon(t.category)} ${catLabel(t.category)}</td>
     <td class="amt">${money(t.amount)}</td>
     <td><button class="del" data-del="${t.id}" title="Delete this transaction">✕</button></td></tr>`).join('');
  const options = CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('');
  return `<section class="panel"><h2>Add a transaction</h2>
    <form id="add-form" class="addform">
      <label>What for <input id="f-label" required maxlength="60" placeholder="e.g. Weekly shop"></label>
      <label>Category <select id="f-category">${options}</select></label>
      <label>Amount £ <input id="f-amount" required type="number" min="0.01" step="0.01" placeholder="0.00"></label>
      <label>Day <input id="f-day" type="number" min="1" max="30" value="25"></label>
      <button type="submit" class="primary">Add transaction</button>
    </form>
    <p class="fineprint">Adding or deleting updates the overview, the category bars and the chart immediately.</p></section>
  ${summaryCards()}
  <section class="panel"><h2>All transactions — ${HOUSEHOLD.month}</h2>
    <table><thead><tr><th>Date</th><th>Description</th><th>Category</th><th>Amount</th><th></th></tr></thead>
    <tbody>${rows}</tbody>
    <tfoot><tr><td colspan="3">Total spent</td><td class="amt">${money(totalSpent())}</td><td></td></tr></tfoot></table></section>`;
}

export function billsView() {
  const rows = BILLS.map((b) =>
    `<tr><td>${b.label}</td><td>${money(b.amount)}</td><td>${b.due}</td>
     <td>${b.paid ? '<span class="paid">✓ Paid</span>' : '<span class="due">Due</span>'}</td></tr>`).join('');
  const paidSum = BILLS.filter((b) => b.paid).reduce((s, b) => s + b.amount, 0);
  const dueSum = BILLS.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
  return `${summaryCards()}
  <section class="panel"><h2>Bills — ${HOUSEHOLD.month}</h2>
    <table><thead><tr><th>Bill</th><th>Amount</th><th>Due</th><th>Status</th></tr></thead>
    <tbody>${rows}</tbody></table>
    <p class="line"><span>Paid so far</span><b>${money(paidSum)}</b></p>
    <p class="line total"><span>Still to leave the account</span><b>${money(dueSum)}</b></p>
    <p class="fineprint">The two unpaid bills (home + car insurance, ${money(dueSum)}) are already counted in the
    month's plan — the “left in the pot” figure on the overview keeps them covered.</p></section>`;
}

export function goalsView() {
  const cards = GOALS.map((g) => {
    const pct = Math.min(100, Math.round((g.saved / g.target) * 100));
    const months = Math.max(1, Math.ceil((g.target - g.saved) / 200));
    return `<div class="goal"><h3>${g.label}</h3>
      <p class="big">${money(g.saved)} <span class="of">of ${money(g.target)}</span></p>
      <span class="bar"><span class="fill" style="width:${pct}%"></span></span>
      <p class="sub">${pct}% there · at £200/month, about ${months} more month${months === 1 ? '' : 's'}</p>
      <p class="fineprint">${g.note}</p></div>`;
  }).join('');
  return `${summaryCards()}
  <section class="panel"><h2>Savings goals</h2><div class="goalgrid">${cards}</div>
  <p class="fineprint">Goals are funded from the £600 monthly savings transfer: £250 holiday, £250 emergency cushion, £100 boiler.</p></section>`;
}

export function drawChart() {
  const cv = document.getElementById('chart');
  if (!cv) return;
  const g = cv.getContext('2d');
  const data = CATEGORIES.map((c) => ({ label: c.label.split(' ')[0], spent: categorySpent(c.id), budget: c.budget }));
  const max = Math.max(...data.map((d) => d.budget)) * 1.1;
  const W = cv.width, H = cv.height, base = H - 34, bw = (W - 50) / data.length;
  g.clearRect(0, 0, W, H);
  g.strokeStyle = '#d8cfc0'; g.beginPath(); g.moveTo(8, base); g.lineTo(W - 4, base); g.stroke();
  data.forEach((d, i) => {
    const x = 14 + i * bw;
    const bh = (d.spent / max) * (base - 16);
    const bbh = (d.budget / max) * (base - 16);
    g.fillStyle = '#e7ddcb'; g.fillRect(x, base - bbh, bw - 12, bbh);
    g.fillStyle = d.spent > d.budget ? '#c0453e' : '#2e7d5b';
    g.fillRect(x, base - bh, bw - 12, bh);
    g.fillStyle = '#4a4238'; g.font = '10px system-ui';
    g.fillText(d.label, x, base + 14);
    g.fillText('£' + Math.round(d.spent), x, base - bh - 4);
  });
  g.fillStyle = '#8a7d68'; g.font = '11px system-ui';
  g.fillText('Pale bar = the plan · Solid bar = spent', 14, 14);
}
