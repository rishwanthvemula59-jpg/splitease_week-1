export function createDemoState() {
  const now = new Date().toISOString();
  const today = now.slice(0, 10);

  const roommates = [
    { id: 'rm-aman', name: 'Aman', createdAt: now },
    { id: 'rm-riya', name: 'Riya', createdAt: now },
    { id: 'rm-karan', name: 'Karan', createdAt: now },
    { id: 'rm-arjun', name: 'Arjun', createdAt: now },
  ];

  const participantIds = roommates.map((r) => r.id);

  const expenses = [
    {
      id: 'exp-demo-1',
      description: 'Monthly flat rent',
      category: 'rent',
      amountInPaise: 2000000,
      paidBy: 'rm-aman',
      participantIds,
      expenseDate: today,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'exp-demo-2',
      description: 'Electricity bill',
      category: 'electricity',
      amountInPaise: 160000,
      paidBy: 'rm-riya',
      participantIds,
      expenseDate: today,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'exp-demo-3',
      description: 'Wi-Fi bill',
      category: 'wifi',
      amountInPaise: 80000,
      paidBy: 'rm-karan',
      participantIds,
      expenseDate: today,
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'exp-demo-4',
      description: 'Groceries',
      category: 'groceries',
      amountInPaise: 160000,
      paidBy: 'rm-arjun',
      participantIds,
      expenseDate: today,
      createdAt: now,
      updatedAt: now,
    },
  ];

  return {
    schemaVersion: 1,
    household: {
      id: 'hh-demo-302',
      name: 'Flat 302',
      createdAt: now,
    },
    roommates,
    expenses,
  };
}
