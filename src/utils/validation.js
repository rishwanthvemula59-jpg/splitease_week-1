import { parseRupeesToPaise } from './currency.js';
import { EXPENSE_CATEGORIES } from '../constants/categories.js';

const VALID_CATEGORY_IDS = new Set(EXPENSE_CATEGORIES.map((c) => c.id));

export function validateRoommate(name, existingRoommates = [], excludeId = null) {
  const trimmed = typeof name === 'string' ? name.trim() : '';

  if (!trimmed) {
    return { valid: false, error: 'Roommate name cannot be empty.' };
  }

  if (trimmed.length < 2) {
    return { valid: false, error: 'Name must be at least 2 characters.' };
  }

  if (trimmed.length > 32) {
    return { valid: false, error: 'Name must be 32 characters or fewer.' };
  }

  const isDuplicate = existingRoommates.some(
    (r) => r.id !== excludeId && r.name.trim().toLowerCase() === trimmed.toLowerCase()
  );

  if (isDuplicate) {
    return { valid: false, error: 'A roommate with this name already exists.' };
  }

  if (!excludeId && existingRoommates.length >= 6) {
    return { valid: false, error: 'Maximum of 6 roommates allowed per household.' };
  }

  return { valid: true, trimmedName: trimmed, error: null };
}

export function validateExpense(input, roommates = []) {
  const errors = {};
  const roommateIds = new Set(roommates.map((r) => r.id));

  const description = typeof input?.description === 'string' ? input.description.trim() : '';
  if (!description) {
    errors.description = 'Enter a short description for this expense.';
  } else if (description.length > 80) {
    errors.description = 'Description must be 80 characters or fewer.';
  }

  const category = input?.category;
  if (!category || !VALID_CATEGORY_IDS.has(category)) {
    errors.category = 'Select a valid category.';
  }

  const amountInPaise = parseRupeesToPaise(input?.amount);
  if (amountInPaise === null) {
    errors.amount = 'Enter a valid amount greater than ₹0 (up to 2 decimal places).';
  }

  if (!input?.paidBy || !roommateIds.has(input.paidBy)) {
    errors.paidBy = 'Select the roommate who paid.';
  }

  const participantIds = Array.isArray(input?.participantIds)
    ? input.participantIds.filter((id) => roommateIds.has(id))
    : [];

  if (participantIds.length === 0) {
    errors.participantIds = 'Select at least one roommate to split with.';
  }

  const expenseDate = typeof input?.expenseDate === 'string' ? input.expenseDate.trim() : '';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) {
    errors.expenseDate = 'Select a valid date.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    sanitized: {
      description,
      category,
      amountInPaise,
      paidBy: input?.paidBy,
      participantIds,
      expenseDate,
    },
  };
}
