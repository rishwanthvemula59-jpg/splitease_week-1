import { describe, it, expect } from 'vitest';
import { validateRoommate, validateExpense } from '../utils/validation.js';

describe('Validation Utilities', () => {
  const roommates = [
    { id: '1', name: 'Aman' },
    { id: '2', name: 'Riya' },
  ];

  it('rejects empty, whitespace, duplicate, and >6 roommates', () => {
    expect(validateRoommate('', roommates).valid).toBe(false);
    expect(validateRoommate('   ', roommates).valid).toBe(false);
    expect(validateRoommate('aman', roommates).valid).toBe(false);
    expect(validateRoommate('Karan', roommates).valid).toBe(true);

    const sixRoommates = [1, 2, 3, 4, 5, 6].map((n) => ({ id: String(n), name: `User ${n}` }));
    expect(validateRoommate('User 7', sixRoommates).valid).toBe(false);
  });

  it('validates expense fields strictly', () => {
    const valid = validateExpense(
      {
        description: 'Electricity bill',
        category: 'electricity',
        amount: '1600.50',
        paidBy: '1',
        participantIds: ['1', '2'],
        expenseDate: '2026-12-15',
      },
      roommates
    );
    expect(valid.valid).toBe(true);
    expect(valid.sanitized.amountInPaise).toBe(160050);

    const zeroAmount = validateExpense(
      {
        description: 'Test',
        category: 'other',
        amount: '0',
        paidBy: '1',
        participantIds: ['1'],
        expenseDate: '2026-12-15',
      },
      roommates
    );
    expect(zeroAmount.valid).toBe(false);

    const threeDecimals = validateExpense(
      {
        description: 'Test',
        category: 'other',
        amount: '10.123',
        paidBy: '1',
        participantIds: ['1'],
        expenseDate: '2026-12-15',
      },
      roommates
    );
    expect(threeDecimals.valid).toBe(false);

    const invalidPayer = validateExpense(
      {
        description: 'Test',
        category: 'other',
        amount: '100',
        paidBy: 'unknown',
        participantIds: ['1'],
        expenseDate: '2026-12-15',
      },
      roommates
    );
    expect(invalidPayer.valid).toBe(false);
  });
});
