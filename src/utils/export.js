import { formatCurrency } from './currency.js';
import { CATEGORY_MAP } from '../constants/categories.js';

export function exportHouseholdJSON(state) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  triggerDownload(blob, `${slugify(state?.household?.name || 'spliteasy')}-backup.json`);
}

export function exportExpensesCSV(expenses = [], roommates = []) {
  const roommateMap = Object.fromEntries(roommates.map((r) => [r.id, r.name]));
  const headers = ['Date', 'Description', 'Category', 'Paid By', 'Amount (INR)', 'Split Among'];

  const rows = expenses.map((exp) => {
    const catLabel = CATEGORY_MAP[exp.category]?.label || exp.category;
    const payer = roommateMap[exp.paidBy] || 'Unknown';
    const amount = (exp.amountInPaise / 100).toFixed(2);
    const participants = (exp.participantIds || [])
      .map((id) => roommateMap[id] || 'Unknown')
      .join('; ');
    return [exp.expenseDate, exp.description, catLabel, payer, amount, participants]
      .map(escapeCSV)
      .join(',');
  });

  const csvContent = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  triggerDownload(blob, 'spliteasy-expenses.csv');
}

export function buildSettlementSummaryText(householdName, settlements = []) {
  if (settlements.length === 0) {
    return `${householdName}: All roommates are settled up!`;
  }
  const lines = settlements.map(
    (s) => `• ${s.fromName} pays ${s.toName} ${formatCurrency(s.amountInPaise)}`
  );
  return [`${householdName} — Suggested Settlements`, ...lines].join('\n');
}

export function buildExpenseSummaryText(householdName, totalInPaise, balances = []) {
  const lines = balances.map((b) => {
    if (b.netBalance > 0) return `• ${b.name}: Gets back ${formatCurrency(b.netBalance)}`;
    if (b.netBalance < 0) return `• ${b.name}: Owes ${formatCurrency(Math.abs(b.netBalance))}`;
    return `• ${b.name}: Settled up`;
  });
  return [
    `${householdName} — Expense Summary`,
    `Total Household Expenses: ${formatCurrency(totalInPaise)}`,
    '',
    ...lines,
  ].join('\n');
}

function escapeCSV(value) {
  const str = String(value ?? '');
  if (/[",\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function slugify(str) {
  return String(str)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'spliteasy';
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
