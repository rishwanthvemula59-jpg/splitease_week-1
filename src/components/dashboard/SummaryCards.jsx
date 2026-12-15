import React from 'react';
import { Receipt, Scale, Users, ArrowLeftRight } from 'lucide-react';
import { formatCurrency } from '../../utils/currency.js';

export function SummaryCards({
  totalExpenses,
  equalShare,
  roommateCount,
  outstandingAmount,
}) {
  const cards = [
    {
      label: 'Total household expenses',
      value: formatCurrency(totalExpenses),
      subtext: 'All recorded bills',
      icon: Receipt,
      accent: 'var(--color-primary)',
      bg: 'var(--color-primary-subtle)',
      featured: true,
    },
    {
      label: 'Equal share per roommate',
      value: formatCurrency(equalShare),
      subtext: `Divided by ${roommateCount} ${roommateCount === 1 ? 'member' : 'members'}`,
      icon: Scale,
      accent: 'var(--color-navy)',
      bg: 'var(--color-surface-secondary)',
    },
    {
      label: 'Roommates',
      value: `${roommateCount} ${roommateCount === 1 ? 'member' : 'members'}`,
      subtext: 'Active in household',
      icon: Users,
      accent: 'var(--color-navy)',
      bg: 'var(--color-surface-secondary)',
    },
    {
      label: 'Outstanding settlements',
      value: formatCurrency(outstandingAmount),
      subtext: outstandingAmount > 0 ? 'Pending transfers' : 'All settled up',
      icon: ArrowLeftRight,
      accent: outstandingAmount > 0 ? 'var(--color-positive)' : 'var(--color-settled)',
      bg: outstandingAmount > 0 ? 'var(--color-positive-bg)' : 'var(--color-surface-secondary)',
    },
  ];

  return (
    <section aria-label="Financial summary" className="summary-grid" style={{ marginBottom: '24px' }}>
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.label}
            className="card card-interactive"
            style={{
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              borderTop: card.featured ? '3px solid var(--color-primary)' : '1px solid var(--color-border)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                {card.label}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: card.bg,
                  color: card.accent,
                }}
              >
                <Icon size={16} />
              </span>
            </div>
            <div
              className="tabular-nums"
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '28px',
                fontWeight: 800,
                color: 'var(--color-navy)',
                letterSpacing: '-0.03em',
                lineHeight: 1.15,
              }}
            >
              {card.value}
            </div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>
              {card.subtext}
            </div>
          </div>
        );
      })}
    </section>
  );
}
