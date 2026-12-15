/**
 * Pure financial calculation engine for SplitEasy.
 * All monetary values are integer paise.
 */

export function calculateTotalExpenses(expenses = []) {
  if (!Array.isArray(expenses) || expenses.length === 0) return 0;
  return expenses.reduce((sum, exp) => {
    const amount = Number.isFinite(exp?.amountInPaise) ? Math.round(exp.amountInPaise) : 0;
    return sum + Math.max(0, amount);
  }, 0);
}

export function calculateEqualShare(totalInPaise, roommateCount) {
  if (!Number.isFinite(totalInPaise) || totalInPaise <= 0) return 0;
  if (!Number.isFinite(roommateCount) || roommateCount <= 0) return 0;
  return Math.round(totalInPaise / roommateCount);
}

/**
 * Splits an expense amount in paise deterministically among participants.
 * Remainder paise are distributed 1 paise at a time in stable participant order.
 * @param {number} amountInPaise
 * @param {string[]} participantIds
 * @returns {Record<string, number>}
 */
export function calculateExpenseShares(amountInPaise, participantIds = []) {
  const shares = {};
  if (!Array.isArray(participantIds) || participantIds.length === 0) {
    return shares;
  }
  const safeAmount = Number.isFinite(amountInPaise) ? Math.max(0, Math.round(amountInPaise)) : 0;
  const count = participantIds.length;
  const baseShare = Math.floor(safeAmount / count);
  const remainder = safeAmount % count;

  participantIds.forEach((id, index) => {
    shares[id] = baseShare + (index < remainder ? 1 : 0);
  });

  return shares;
}

export function calculateAmountPaid(expenses = [], roommates = []) {
  const paidMap = {};
  roommates.forEach((r) => {
    paidMap[r.id] = 0;
  });

  expenses.forEach((exp) => {
    if (exp?.paidBy && Object.prototype.hasOwnProperty.call(paidMap, exp.paidBy)) {
      const amount = Number.isFinite(exp.amountInPaise) ? Math.max(0, Math.round(exp.amountInPaise)) : 0;
      paidMap[exp.paidBy] += amount;
    }
  });

  return paidMap;
}

/**
 * Calculates paid, allocated share, and net balance for each roommate.
 * Net balance = amountPaid - allocatedShare.
 * Sum of all net balances is guaranteed to be 0 paise when all expenses have valid participants.
 */
export function calculateRoommateBalances(expenses = [], roommates = []) {
  if (!Array.isArray(roommates) || roommates.length === 0) return [];

  const paidMap = calculateAmountPaid(expenses, roommates);
  const shareMap = {};
  const roommateIdSet = new Set(roommates.map((r) => r.id));

  roommates.forEach((r) => {
    shareMap[r.id] = 0;
  });

  expenses.forEach((exp) => {
    const rawParticipants = Array.isArray(exp?.participantIds) && exp.participantIds.length > 0
      ? exp.participantIds
      : roommates.map((r) => r.id);

    // Filter to valid existing roommates in stable roommate order
    const validParticipants = roommates
      .map((r) => r.id)
      .filter((id) => rawParticipants.includes(id) && roommateIdSet.has(id));

    if (validParticipants.length === 0) return;

    const shares = calculateExpenseShares(exp.amountInPaise, validParticipants);
    Object.entries(shares).forEach(([id, share]) => {
      shareMap[id] += share;
    });
  });

  return roommates.map((roommate) => {
    const amountPaid = paidMap[roommate.id] || 0;
    const allocatedShare = shareMap[roommate.id] || 0;
    const netBalance = amountPaid - allocatedShare;
    return {
      roommateId: roommate.id,
      name: roommate.name,
      amountPaid,
      allocatedShare,
      netBalance,
    };
  });
}

export function calculateCategoryTotals(expenses = []) {
  const totals = {};
  const totalExpenses = calculateTotalExpenses(expenses);

  expenses.forEach((exp) => {
    const cat = exp?.category || 'other';
    const amount = Number.isFinite(exp?.amountInPaise) ? Math.max(0, Math.round(exp.amountInPaise)) : 0;
    totals[cat] = (totals[cat] || 0) + amount;
  });

  return Object.entries(totals)
    .map(([category, amountInPaise]) => ({
      category,
      amountInPaise,
      percentage: totalExpenses > 0 ? (amountInPaise / totalExpenses) * 100 : 0,
    }))
    .sort((a, b) => b.amountInPaise - a.amountInPaise);
}

export function calculateOutstandingAmount(balances = []) {
  if (!Array.isArray(balances) || balances.length === 0) return 0;
  return balances.reduce((sum, b) => {
    return b.netBalance > 0 ? sum + b.netBalance : sum;
  }, 0);
}
