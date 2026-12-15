import React from 'react';

export function Footer() {
  return (
    <footer
      style={{
        marginTop: '48px',
        padding: '20px 0 32px',
        borderTop: '1px solid var(--color-border)',
        color: 'var(--color-text-secondary)',
        fontSize: '12px',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
        }}
      >
        <span>SplitEasy — Shared living, simplified.</span>
        <span>All data is stored locally on this device and is not synced across devices.</span>
      </div>
    </footer>
  );
}
