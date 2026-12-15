import React from 'react';
import { ArrowRight, Copy, CheckCircle2 } from 'lucide-react';
import { Avatar } from '../ui/Avatar.jsx';
import { Button } from '../ui/Button.jsx';
import { formatCurrency } from '../../utils/currency.js';
import { buildSettlementSummaryText } from '../../utils/export.js';

export function SettlementPanel({ householdName, settlements = [], onShowToast }) {
  const handleCopy = async () => {
    const text = buildSettlementSummaryText(householdName, settlements);
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('Settlement summary copied.');
    } catch {
      onShowToast('Could not copy to clipboard.', 'error');
    }
  };

  return (
    <section className="card" style={{ padding: '20px' }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '14px',
        }}
      >
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Suggested Settlements</h2>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Suggested transfers to settle balances (not completed payments)
          </p>
        </div>
        {settlements.length > 0 && (
          <Button variant="secondary" size="sm" onClick={handleCopy} aria-label="Copy settlement summary">
            <Copy size={13} />
            Copy
          </Button>
        )}
      </div>

      {settlements.length === 0 ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '14px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--color-positive-bg)',
            color: 'var(--color-positive)',
            fontSize: '13px',
            fontWeight: 500,
          }}
        >
          <CheckCircle2 size={16} />
          <span>Everyone is settled up. No transfers needed.</span>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {settlements.map((s) => (
            <div
              key={s.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-surface-secondary)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0, flex: 1 }}>
                <Avatar name={s.fromName} size={26} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {s.fromName}
                </span>
                <ArrowRight size={14} color="var(--color-text-secondary)" aria-hidden="true" />
                <Avatar name={s.toName} size={26} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
                  {s.toName}
                </span>
              </div>
              <span
                className="tabular-nums"
                style={{
                  fontSize: '13px',
                  fontWeight: 700,
                  color: 'var(--color-navy)',
                  whiteSpace: 'nowrap',
                }}
              >
                {formatCurrency(s.amountInPaise)}
              </span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
