import React, { useState, useEffect } from 'react';
import { Dialog } from '../ui/Dialog.jsx';
import { Button } from '../ui/Button.jsx';
import { Avatar } from '../ui/Avatar.jsx';
import { EXPENSE_CATEGORIES } from '../../constants/categories.js';
import { validateExpense } from '../../utils/validation.js';
import { formatCurrency, parseRupeesToPaise } from '../../utils/currency.js';

export function ExpenseDialog({
  open,
  onClose,
  roommates = [],
  initialExpense = null,
  onSubmit,
}) {
  const isEditing = Boolean(initialExpense);
  const today = new Date().toISOString().slice(0, 10);

  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('rent');
  const [amount, setAmount] = useState('');
  const [paidBy, setPaidBy] = useState('');
  const [expenseDate, setExpenseDate] = useState(today);
  const [participantIds, setParticipantIds] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      if (initialExpense) {
        setDescription(initialExpense.description);
        setCategory(initialExpense.category);
        setAmount((initialExpense.amountInPaise / 100).toString());
        setPaidBy(initialExpense.paidBy);
        setExpenseDate(initialExpense.expenseDate);
        setParticipantIds(initialExpense.participantIds || roommates.map((r) => r.id));
      } else {
        setDescription('');
        setCategory('groceries');
        setAmount('');
        setPaidBy(roommates[0]?.id || '');
        setExpenseDate(today);
        setParticipantIds(roommates.map((r) => r.id));
      }
      setErrors({});
    }
  }, [open, initialExpense, roommates, today]);

  const toggleParticipant = (id) => {
    setParticipantIds((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    );
    if (errors.participantIds) {
      setErrors((prev) => ({ ...prev, participantIds: undefined }));
    }
  };

  const parsedPaise = parseRupeesToPaise(amount);
  const perPersonPreview =
    parsedPaise && participantIds.length > 0
      ? Math.round(parsedPaise / participantIds.length)
      : 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = validateExpense(
      {
        description,
        category,
        amount,
        paidBy,
        participantIds,
        expenseDate,
      },
      roommates
    );

    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    onSubmit(result.sanitized);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={isEditing ? 'Edit Expense' : 'Add Shared Expense'}
      description="Enter the expense details. Shares are calculated automatically."
      maxWidth={520}
    >
      <form onSubmit={handleSubmit} noValidate>
        {/* Description */}
        <div style={{ marginBottom: '14px' }}>
          <label
            htmlFor="exp-description"
            style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '5px' }}
          >
            Description
          </label>
          <input
            id="exp-description"
            type="text"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              if (errors.description) setErrors((p) => ({ ...p, description: undefined }));
            }}
            placeholder="e.g., December flat rent, Electricity bill"
            style={{
              width: '100%',
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              border: `1px solid ${errors.description ? 'var(--color-negative)' : 'var(--color-border-strong)'}`,
              fontSize: '14px',
            }}
          />
          {errors.description && (
            <p role="alert" style={{ fontSize: '12px', color: 'var(--color-negative)', marginTop: '4px' }}>
              {errors.description}
            </p>
          )}
        </div>

        {/* Amount & Date */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div>
            <label
              htmlFor="exp-amount"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '5px' }}
            >
              Amount (INR)
            </label>
            <div style={{ position: 'relative' }}>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  left: '12px',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--color-text-secondary)',
                  fontWeight: 600,
                }}
              >
                ₹
              </span>
              <input
                id="exp-amount"
                type="text"
                inputMode="decimal"
                value={amount}
                onChange={(e) => {
                  setAmount(e.target.value);
                  if (errors.amount) setErrors((p) => ({ ...p, amount: undefined }));
                }}
                placeholder="0.00"
                style={{
                  width: '100%',
                  padding: '10px 12px 10px 28px',
                  borderRadius: 'var(--radius-sm)',
                  border: `1px solid ${errors.amount ? 'var(--color-negative)' : 'var(--color-border-strong)'}`,
                  fontSize: '14px',
                }}
              />
            </div>
            {errors.amount && (
              <p role="alert" style={{ fontSize: '12px', color: 'var(--color-negative)', marginTop: '4px' }}>
                {errors.amount}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="exp-date"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '5px' }}
            >
              Date
            </label>
            <input
              id="exp-date"
              type="date"
              value={expenseDate}
              onChange={(e) => setExpenseDate(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-strong)',
                fontSize: '14px',
              }}
            />
          </div>
        </div>

        {/* Category & Paid By */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '12px',
            marginBottom: '16px',
          }}
        >
          <div>
            <label
              htmlFor="exp-category"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '5px' }}
            >
              Category
            </label>
            <select
              id="exp-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-strong)',
                fontSize: '14px',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              {EXPENSE_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="exp-paid-by"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '5px' }}
            >
              Paid by
            </label>
            <select
              id="exp-paid-by"
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-strong)',
                fontSize: '14px',
                backgroundColor: 'var(--color-surface)',
              }}
            >
              {roommates.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Split between */}
        <div style={{ marginBottom: '18px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: '8px',
            }}
          >
            <span style={{ fontSize: '13px', fontWeight: 600 }}>
              Split between ({participantIds.length}/{roommates.length})
            </span>
            {perPersonPreview > 0 && (
              <span
                className="tabular-nums"
                style={{ fontSize: '12px', fontWeight: 600, color: 'var(--color-primary)' }}
              >
                {formatCurrency(perPersonPreview)} / person
              </span>
            )}
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {roommates.map((r) => {
              const selected = participantIds.includes(r.id);
              return (
                <label
                  key={r.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '7px',
                    padding: '6px 10px',
                    borderRadius: 'var(--radius-full)',
                    border: `1px solid ${selected ? 'var(--color-primary)' : 'var(--color-border-strong)'}`,
                    backgroundColor: selected ? 'var(--color-primary-subtle)' : 'var(--color-surface)',
                    cursor: 'pointer',
                    fontSize: '13px',
                    fontWeight: 500,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={selected}
                    onChange={() => toggleParticipant(r.id)}
                    style={{ accentColor: 'var(--color-primary)' }}
                  />
                  <Avatar name={r.name} size={20} />
                  <span>{r.name}</span>
                </label>
              );
            })}
          </div>
          {errors.participantIds && (
            <p role="alert" style={{ fontSize: '12px', color: 'var(--color-negative)', marginTop: '4px' }}>
              {errors.participantIds}
            </p>
          )}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary">
            {isEditing ? 'Save Changes' : 'Add Expense'}
          </Button>
        </div>
      </form>
    </Dialog>
  );
}
