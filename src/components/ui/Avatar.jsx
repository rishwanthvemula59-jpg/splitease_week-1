import React from 'react';

const AVATAR_PALETTE = [
  { bg: '#EDF5FF', text: '#175FC4', border: '#BFDBFE' },
  { bg: '#EAF7EF', text: '#138A55', border: '#BBF7D0' },
  { bg: '#F1F5F9', text: '#14243D', border: '#CBD5E1' },
  { bg: '#FFF7E6', text: '#B7791F', border: '#FDE68A' },
  { bg: '#E0F2FE', text: '#0369A1', border: '#BAE6FD' },
  { bg: '#F0FDF4', text: '#15803D', border: '#BBF7D0' },
];

export function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getColorIndex(name = '') {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) % AVATAR_PALETTE.length;
  }
  return Math.abs(hash);
}

export function Avatar({ name = '', size = 32 }) {
  const palette = AVATAR_PALETTE[getColorIndex(name)];
  const fontSize = Math.max(11, Math.round(size * 0.38));

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: `${size}px`,
        height: `${size}px`,
        minWidth: `${size}px`,
        borderRadius: 'var(--radius-full)',
        backgroundColor: palette.bg,
        color: palette.text,
        border: `1px solid ${palette.border}`,
        fontSize: `${fontSize}px`,
        fontWeight: 700,
        letterSpacing: '-0.02em',
        userSelect: 'none',
      }}
    >
      {getInitials(name)}
    </span>
  );
}
