// Hearth Budget — routing and wiring. Hash routes pick the view; after
// each render, the view's own controls (add/delete transaction, chart)
// are wired. State lives in data.js and persists for the session only.

import { overviewView, transactionsView, billsView, goalsView, drawChart } from './views.js';
import { addTransaction, deleteTransaction } from './data.js';

const app = document.getElementById('app');
const ROUTES = {
  '/': overviewView,
  '/transactions': transactionsView,
  '/bills': billsView,
  '/goals': goalsView,
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  app.innerHTML = ROUTES[route]();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('on', a.dataset.nav === route.slice(1) || (route === '/' && a.dataset.nav === 'overview'));
  });
  drawChart();
  wireTransactions();
}

function wireTransactions() {
  const form = document.getElementById('add-form');
  if (form) {
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      const label = document.getElementById('f-label').value.trim();
      const category = document.getElementById('f-category').value;
      const amount = Number(document.getElementById('f-amount').value);
      const day = Math.min(30, Math.max(1, Number(document.getElementById('f-day').value) || 25));
      if (!label || !(amount > 0)) return;
      addTransaction(label, category, amount, day);
      render();
    });
  }
  document.querySelectorAll('[data-del]').forEach((btn) => {
    btn.addEventListener('click', () => {
      deleteTransaction(Number(btn.dataset.del));
      render();
    });
  });
}

window.addEventListener('hashchange', render);
render();
