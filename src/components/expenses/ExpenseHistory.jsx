import React, { useState, useMemo } from 'react';
import { Search, Pencil, Trash2, Plus, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { EXPENSE_CATEGORIES, CATEGORY_MAP } from '../../constants/categories.js';
import { CategoryIcon } from './CategoryIcon.jsx';
import { Avatar } from '../ui/Avatar.jsx';
import { Button } from '../ui/Button.jsx';
import { ConfirmDialog } from '../ui/ConfirmDialog.jsx';
import { formatCurrency } from '../../utils/currency.js';

export function ExpenseHistory({
  expenses = [],
  roommates = [],
  onAddExpense,
  onEditExpense,
  onDeleteExpense,
}) {
  const shouldReduceMotion = useReducedMotion();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [payerFilter, setPayerFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const roommateMap = useMemo(
    () => Object.fromEntries(roommates.map((r) => [r.id, r])),
    [roommates]
  );

  const hasActiveFilters =
    search.trim() !== '' || categoryFilter !== 'all' || payerFilter !== 'all' || sortBy !== 'newest';

  const filteredExpenses = useMemo(() => {
    const query = search.trim().toLowerCase();
    const list = expenses.filter((exp) => {
      if (query && !exp.description.toLowerCase().includes(query)) return false;
      if (categoryFilter !== 'all' && exp.category !== categoryFilter) return false;
      if (payerFilter !== 'all' && exp.paidBy !== payerFilter) return false;
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return b.expenseDate.localeCompare(a.expenseDate) || b.createdAt.localeCompare(a.createdAt);
      if (sortBy === 'oldest') return a.expenseDate.localeCompare(b.expenseDate) || a.createdAt.localeCompare(b.createdAt);
      if (sortBy === 'highest') return b.amountInPaise - a.amountInPaise;
      if (sortBy === 'lowest') return a.amountInPaise - b.amountInPaise;
      return 0;
    });
  }, [expenses, search, categoryFilter, payerFilter, sortBy]);

  const clearFilters = () => {
    setSearch('');
    setCategoryFilter('all');
    setPayerFilter('all');
    setSortBy('newest');
  };

  return (
    <section id="expenses" className="card" style={{ padding: '20px' }}>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '16px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Expense History</h2>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            {expenses.length} {expenses.length === 1 ? 'expense' : 'expenses'} recorded
          </p>
        </div>
        <Button variant="subtle" size="sm" onClick={onAddExpense}>
          <Plus size={15} />
          Add Expense
        </Button>
      </div>

      {/* Filters */}
      {expenses.length > 0 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '8px',
            marginBottom: '16px',
          }}
        >
          <div style={{ position: 'relative' }}>
            <Search
              size={15}
              color="var(--color-text-muted)"
              style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }}
            />
            <input
              type="text"
              aria-label="Search expenses"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search description..."
              style={{
                width: '100%',
                padding: '8px 10px 8px 32px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-strong)',
                fontSize: '13px',
              }}
            />
          </div>

          <select
            aria-label="Filter by category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border-strong)',
              fontSize: '13px',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <option value="all">All categories</option>
            {EXPENSE_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by payer"
            value={payerFilter}
            onChange={(e) => setPayerFilter(e.target.value)}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border-strong)',
              fontSize: '13px',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <option value="all">All payers</option>
            {roommates.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Sort expenses"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            style={{
              padding: '8px 10px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--color-border-strong)',
              fontSize: '13px',
              backgroundColor: 'var(--color-surface)',
            }}
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="highest">Highest amount</option>
            <option value="lowest">Lowest amount</option>
          </select>
        </div>
      )}

      {hasActiveFilters && (
        <div style={{ marginBottom: '12px' }}>
          <button
            type="button"
            onClick={clearFilters}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              background: 'none',
              border: 'none',
              color: 'var(--color-primary)',
              fontSize: '12px',
              fontWeight: 600,
              cursor: 'pointer',
              padding: 0,
            }}
          >
            <X size={13} />
            Clear filters
          </button>
        </div>
      )}

      {/* Empty states */}
      {expenses.length === 0 ? (
        <div
          style={{
            textAlign: 'center',
            padding: '36px 16px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--color-surface-secondary)',
            border: '1px dashed var(--color-border-strong)',
          }}
        >
          <p style={{ fontSize: '15px', fontWeight: 600, color: 'var(--color-navy)', marginBottom: '6px' }}>
            No expenses recorded yet
          </p>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>
            Add your first shared bill—rent, electricity, Wi-Fi, or groceries—to see balances.
          </p>
          <Button variant="primary" size="sm" onClick={onAddExpense}>
            <Plus size={15} />
            Add First Expense
          </Button>
        </div>
      ) : filteredExpenses.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '28px 16px', color: 'var(--color-text-secondary)' }}>
          <p style={{ fontSize: '14px', marginBottom: '8px' }}>No expenses match your current filters.</p>
          <Button variant="secondary" size="sm" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <AnimatePresence initial={false}>
            {filteredExpenses.map((exp) => {
              const cat = CATEGORY_MAP[exp.category] || { label: 'Other', color: '#64748B' };
              const payer = roommateMap[exp.paidBy];
              const isSelective =
                Array.isArray(exp.participantIds) &&
                exp.participantIds.length > 0 &&
                exp.participantIds.length < roommates.length;

              return (
                <motion.div
                  key={exp.id}
                  layout={!shouldReduceMotion}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border)',
                    backgroundColor: 'var(--color-surface)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: 1 }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '36px',
                        height: '36px',
                        minWidth: '36px',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--color-surface-secondary)',
                        color: cat.color,
                      }}
                    >
                      <CategoryIcon category={exp.category} size={17} />
                    </span>

                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '14px',
                          fontWeight: 600,
                          color: 'var(--color-text-primary)',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {exp.description}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          flexWrap: 'wrap',
                          alignItems: 'center',
                          gap: '8px',
                          fontSize: '12px',
                          color: 'var(--color-text-secondary)',
                          marginTop: '2px',
                        }}
                      >
                        <span>{cat.label}</span>
                        <span>·</span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                          <Avatar name={payer?.name || '?'} size={18} />
                          Paid by {payer?.name || 'Unknown'}
                        </span>
                        <span>·</span>
                        <span>{exp.expenseDate}</span>
                        {isSelective && (
                          <>
                            <span>·</span>
                            <span style={{ color: 'var(--color-primary)', fontWeight: 500 }}>
                              Split among {exp.participantIds.length}
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span
                      className="tabular-nums"
                      style={{
                        fontSize: '15px',
                        fontWeight: 700,
                        color: 'var(--color-navy)',
                      }}
                    >
                      {formatCurrency(exp.amountInPaise)}
                    </span>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        type="button"
                        onClick={() => onEditExpense(exp)}
                        aria-label={`Edit ${exp.description}`}
                        className="touch-target"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid transparent',
                          backgroundColor: 'transparent',
                          color: 'var(--color-text-secondary)',
                          cursor: 'pointer',
                        }}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(exp)}
                        aria-label={`Delete ${exp.description}`}
                        className="touch-target"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          width: '32px',
                          height: '32px',
                          borderRadius: 'var(--radius-sm)',
                          border: '1px solid transparent',
                          backgroundColor: 'transparent',
                          color: 'var(--color-negative)',
                          cursor: 'pointer',
                        }}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            onDeleteExpense(deleteTarget.id);
          }
        }}
        title="Delete expense?"
        message={
          deleteTarget
            ? `Are you sure you want to delete "${deleteTarget.description}" (${formatCurrency(
                deleteTarget.amountInPaise
              )})? All balances will be recalculated.`
            : ''
        }
        confirmLabel="Delete"
      />
    </section>
  );
}
