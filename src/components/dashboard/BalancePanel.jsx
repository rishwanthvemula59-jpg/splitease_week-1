import React from 'react';
import { Avatar } from '../ui/Avatar.jsx';
import { formatCurrency } from '../../utils/currency.js';

export function BalancePanel({ balances = [] }) {
  return (
    <section id="roommates" className="card" style={{ padding: '20px' }}>
      <div style={{ marginBottom: '16px' }}>
        <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Roommate Balances</h2>
        <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
          Net balance = Amount paid minus allocated share
        </p>
      </div>

      {balances.length === 0 ? (
        <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>
          No roommates in this household yet.
        </p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {balances.map((b) => {
            const isPositive = b.netBalance > 0;
            const isNegative = b.netBalance < 0;

            const statusColor = isPositive
              ? 'var(--color-positive)'
              : isNegative
              ? 'var(--color-negative)'
              : 'var(--color-settled)';

            const statusBg = isPositive
              ? 'var(--color-positive-bg)'
              : isNegative
              ? 'var(--color-negative-bg)'
              : 'var(--color-surface-secondary)';

            const statusText = isPositive
              ? `Gets back ${formatCurrency(b.netBalance)}`
              : isNegative
              ? `Owes ${formatCurrency(Math.abs(b.netBalance))}`
              : 'Settled up';

            return (
              <div
                key={b.roommateId}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                  <Avatar name={b.name} size={36} />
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
                      {b.name}
                    </div>
                    <div
                      className="tabular-nums"
                      style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}
                    >
                      Paid {formatCurrency(b.amountPaid)} · Share {formatCurrency(b.allocatedShare)}
                    </div>
                  </div>
                </div>

                <span
                  className="tabular-nums"
                  style={{
                    padding: '5px 10px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: statusBg,
                    color: statusColor,
                    fontSize: '12px',
                    fontWeight: 600,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {statusText}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
