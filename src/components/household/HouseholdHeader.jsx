import React from 'react';
import { Plus, Pencil, Users, Calendar, Home } from 'lucide-react';
import { Button } from '../ui/Button.jsx';

export function HouseholdHeader({
  householdName,
  roommateCount,
  onEditHousehold,
  onAddExpense,
}) {
  const formattedDate = new Intl.DateTimeFormat('en-IN', {
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <section
      id="overview"
      className="card"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        padding: '20px 24px',
        margin: '20px 0',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--color-primary-subtle)',
            color: 'var(--color-primary)',
          }}
        >
          <Home size={22} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <h1 style={{ fontSize: '24px', fontWeight: 800, color: 'var(--color-navy)' }}>
              {householdName}
            </h1>
            <button
              type="button"
              onClick={onEditHousehold}
              aria-label="Edit household settings"
              className="touch-target"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '28px',
                height: '28px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-surface-secondary)',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
              }}
            >
              <Pencil size={13} />
            </button>
          </div>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '12px',
              fontSize: '13px',
              color: 'var(--color-text-secondary)',
            }}
          >
            <span>Manage your shared home expenses in one place.</span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--color-surface-secondary)',
                border: '1px solid var(--color-border)',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              <Users size={13} />
              {roommateCount} {roommateCount === 1 ? 'roommate' : 'roommates'}
            </span>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '5px',
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
                backgroundColor: 'var(--color-surface-secondary)',
                border: '1px solid var(--color-border)',
                fontSize: '12px',
                fontWeight: 500,
              }}
            >
              <Calendar size={13} />
              {formattedDate}
            </span>
          </div>
        </div>
      </div>

      <Button variant="primary" size="lg" onClick={onAddExpense}>
        <Plus size={18} />
        Add Expense
      </Button>
    </section>
  );
}
