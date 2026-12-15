export const EXPENSE_CATEGORIES = [
  { id: 'rent', label: 'Flat rent', color: '#2276E3' },
  { id: 'electricity', label: 'Electricity', color: '#175FC4' },
  { id: 'water', label: 'Water', color: '#0EA5E9' },
  { id: 'wifi', label: 'Wi-Fi and internet', color: '#14243D' },
  { id: 'groceries', label: 'Groceries', color: '#138A55' },
  { id: 'maintenance', label: 'Maintenance', color: '#475569' },
  { id: 'gas', label: 'Cooking gas', color: '#B7791F' },
  { id: 'cleaning', label: 'Cleaning', color: '#0D9488' },
  { id: 'supplies', label: 'Household supplies', color: '#64748B' },
  { id: 'other', label: 'Other', color: '#94A3B8' },
];

export const CATEGORY_MAP = Object.fromEntries(
  EXPENSE_CATEGORIES.map((cat) => [cat.id, cat])
);
