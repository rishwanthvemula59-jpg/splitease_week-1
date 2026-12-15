import { describe, it, expect } from 'vitest';
import { generateSettlements } from '../utils/settlements.js';
import { calculateRoommateBalances } from '../utils/calculations.js';
import { createDemoState } from '../constants/demoData.js';

describe('Settlement Suggestion Engine', () => {
  it('generates exact settlements for Flat 302 demo', () => {
    const demo = createDemoState();
    const balances = calculateRoommateBalances(demo.expenses, demo.roommates);
    const settlements = generateSettlements(balances);

    expect(settlements).toHaveLength(3);
    const totalSettled = settlements.reduce((s, t) => s + t.amountInPaise, 0);
    expect(totalSettled).toBe(1400000);
    expect(settlements.every((t) => t.toName === 'Aman')).toBe(true);
  });

  it('handles multiple creditors and debtors', () => {
    const balances = [
      { roommateId: '1', name: 'Aman', netBalance: 60000 },
      { roommateId: '2', name: 'Riya', netBalance: 40000 },
      { roommateId: '3', name: 'Karan', netBalance: -50000 },
      { roommateId: '4', name: 'Arjun', netBalance: -50000 },
    ];
    const settlements = generateSettlements(balances);
    const totalSettled = settlements.reduce((s, t) => s + t.amountInPaise, 0);
    expect(totalSettled).toBe(100000);
  });

  it('returns empty array when all roommates are settled', () => {
    const balances = [
      { roommateId: '1', name: 'Aman', netBalance: 0 },
      { roommateId: '2', name: 'Riya', netBalance: 0 },
    ];
    expect(generateSettlements(balances)).toEqual([]);
  });
});
