import React from 'react';

const VARIANT_STYLES = {
  primary: {
    backgroundColor: 'var(--color-primary)',
    color: '#FFFFFF',
    border: '1px solid var(--color-primary)',
  },
  secondary: {
    backgroundColor: 'var(--color-surface)',
    color: 'var(--color-text-primary)',
    border: '1px solid var(--color-border-strong)',
  },
  subtle: {
    backgroundColor: 'var(--color-primary-subtle)',
    color: 'var(--color-primary)',
    border: '1px solid transparent',
  },
  danger: {
    backgroundColor: 'var(--color-negative)',
    color: '#FFFFFF',
    border: '1px solid var(--color-negative)',
  },
  ghost: {
    backgroundColor: 'transparent',
    color: 'var(--color-text-secondary)',
    border: '1px solid transparent',
  },
};

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  disabled = false,
  className = '',
  style = {},
  ...props
}) {
  const padding = size === 'sm' ? '6px 12px' : size === 'lg' ? '12px 20px' : '9px 16px';
  const fontSize = size === 'sm' ? '13px' : '14px';

  return (
    <button
      type={type}
      disabled={disabled}
      className={`touch-target ${className}`}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        padding,
        fontSize,
        fontWeight: 600,
        lineHeight: 1.25,
        borderRadius: 'var(--radius-sm)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        transition: 'background-color 150ms ease, border-color 150ms ease, transform 100ms ease',
        whiteSpace: 'nowrap',
        ...VARIANT_STYLES[variant],
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
