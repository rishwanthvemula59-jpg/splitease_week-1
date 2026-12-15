import { describe, it, expect } from 'vitest';
import {
  calculateTotalExpenses,
  calculateEqualShare,
  calculateExpenseShares,
  calculateAmountPaid,
  calculateRoommateBalances,
  calculateCategoryTotals,
  calculateOutstandingAmount,
} from '../utils/calculations.js';
import { formatCurrency } from '../utils/currency.js';
import { createDemoState } from '../constants/demoData.js';

describe('Financial Calculation Engine', () => {
  it('verifies the assignment test case (Aman 900, Riya 300, Karan 0)', () => {
    const roommates = [
      { id: 'aman', name: 'Aman' },
      { id: 'riya', name: 'Riya' },
      { id: 'karan', name: 'Karan' },
    ];
    const participantIds = roommates.map((r) => r.id);
    const expenses = [
      { id: 'e1', description: 'Dinner', category: 'groceries', amountInPaise: 90000, paidBy: 'aman', participantIds },
      { id: 'e2', description: 'Snacks', category: 'groceries', amountInPaise: 30000, paidBy: 'riya', participantIds },
    ];

    const total = calculateTotalExpenses(expenses);
    const equalShare = calculateEqualShare(total, roommates.length);
    const balances = calculateRoommateBalances(expenses, roommates);
    const outstanding = calculateOutstandingAmount(balances);

    expect(total).toBe(120000);
    expect(equalShare).toBe(40000);
    expect(balances.find((b) => b.roommateId === 'aman').netBalance).toBe(50000);
    expect(balances.find((b) => b.roommateId === 'riya').netBalance).toBe(-10000);
    expect(balances.find((b) => b.roommateId === 'karan').netBalance).toBe(-40000);
    expect(outstanding).toBe(50000);

    const sumOfBalances = balances.reduce((s, b) => s + b.netBalance, 0);
    expect(sumOfBalances).toBe(0);
  });

  it('verifies the Flat 302 demo household dataset', () => {
    const demo = createDemoState();
    const total = calculateTotalExpenses(demo.expenses);
    const equalShare = calculateEqualShare(total, demo.roommates.length);
    const balances = calculateRoommateBalances(demo.expenses, demo.roommates);
    const outstanding = calculateOutstandingAmount(balances);

    expect(total).toBe(2400000);
    expect(equalShare).toBe(600000);
    expect(balances.find((b) => b.name === 'Aman').netBalance).toBe(1400000);
    expect(balances.find((b) => b.name === 'Riya').netBalance).toBe(-440000);
    expect(balances.find((b) => b.name === 'Karan').netBalance).toBe(-520000);
    expect(balances.find((b) => b.name === 'Arjun').netBalance).toBe(-440000);
    expect(outstanding).toBe(1400000);
    expect(balances.reduce((s, b) => s + b.netBalance, 0)).toBe(0);
  });

  it('handles ₹100 divided among three roommates deterministically', () => {
    const shares = calculateExpenseShares(10000, ['a', 'b', 'c']);
    expect(shares.a).toBe(3334);
    expect(shares.b).toBe(3333);
    expect(shares.c).toBe(3333);
    expect(shares.a + shares.b + shares.c).toBe(10000);
  });

  it('handles selective expense splitting accurately', () => {
    const roommates = [
      { id: 'a', name: 'Aman' },
      { id: 'b', name: 'Riya' },
      { id: 'c', name: 'Karan' },
    ];
    const expenses = [
      { id: 'e1', amountInPaise: 100000, paidBy: 'a', participantIds: ['a', 'b'] },
    ];
    const balances = calculateRoommateBalances(expenses, roommates);
    expect(balances.find((b) => b.roommateId === 'a').netBalance).toBe(50000);
    expect(balances.find((b) => b.roommateId === 'b').netBalance).toBe(-50000);
    expect(balances.find((b) => b.roommateId === 'c').netBalance).toBe(0);
    expect(balances.reduce((s, b) => s + b.netBalance, 0)).toBe(0);
  });

  it('handles empty expense list, zero roommates, and one roommate safely', () => {
    expect(calculateTotalExpenses([])).toBe(0);
    expect(calculateEqualShare(0, 0)).toBe(0);
    expect(calculateRoommateBalances([], [])).toEqual([]);
    expect(calculateAmountPaid([], [{ id: 'a', name: 'Aman' }])).toEqual({ a: 0 });
    expect(calculateCategoryTotals([])).toEqual([]);
    expect(calculateOutstandingAmount([])).toBe(0);
  });

  it('formats Indian currency without negative zero', () => {
    expect(formatCurrency(2400000)).toBe('₹24,000.00');
    expect(formatCurrency(12500000)).toBe('₹1,25,000.00');
    expect(formatCurrency(-0)).toBe('₹0.00');
  });
});
