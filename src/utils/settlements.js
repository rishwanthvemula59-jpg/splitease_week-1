/**
 * Deterministic greedy settlement suggestion engine.
 * Matches debtors (negative balance) with creditors (positive balance).
 */
export function generateSettlements(balances = []) {
  if (!Array.isArray(balances) || balances.length === 0) return [];

  const creditors = balances
    .filter((b) => b.netBalance > 0)
    .map((b) => ({
      roommateId: b.roommateId,
      name: b.name,
      remaining: b.netBalance,
    }))
    .sort((a, b) => b.remaining - a.remaining || a.name.localeCompare(b.name));

  const debtors = balances
    .filter((b) => b.netBalance < 0)
    .map((b) => ({
      roommateId: b.roommateId,
      name: b.name,
      remaining: Math.abs(b.netBalance),
    }))
    .sort((a, b) => b.remaining - a.remaining || a.name.localeCompare(b.name));

  const settlements = [];
  let i = 0;
  let j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amountInPaise = Math.min(debtor.remaining, creditor.remaining);

    if (amountInPaise > 0) {
      settlements.push({
        id: `${debtor.roommateId}->${creditor.roommateId}`,
        fromId: debtor.roommateId,
        fromName: debtor.name,
        toId: creditor.roommateId,
        toName: creditor.name,
        amountInPaise,
      });
    }

    debtor.remaining -= amountInPaise;
    creditor.remaining -= amountInPaise;

    if (debtor.remaining === 0) i += 1;
    if (creditor.remaining === 0) j += 1;
  }

  return settlements;
}
