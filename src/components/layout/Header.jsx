import React from 'react';
import { Settings, HardDrive } from 'lucide-react';
import { Avatar } from '../ui/Avatar.jsx';

export function Header({
  householdName,
  storageStatus,
  activeSection,
  onNavigate,
  onOpenSettings,
  hasHousehold,
}) {
  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'expenses', label: 'Expenses' },
    { id: 'roommates', label: 'Roommates' },
  ];

  const statusLabel =
    storageStatus === 'saved'
      ? 'Saved locally'
      : storageStatus === 'corrupted'
      ? 'Storage issue'
      : 'Local only';

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        backgroundColor: 'var(--color-surface)',
        borderBottom: '1px solid var(--color-border)',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          height: '64px',
          gap: '16px',
        }}
      >
        {/* Left: Custom Geometric Logo + Wordmark */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('overview');
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            textDecoration: 'none',
            color: 'var(--color-navy)',
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="28" height="28" rx="8" fill="#2276E3" />
            <path
              d="M7 13.5L14 7.5L21 13.5V20.5C21 21.0523 20.5523 21.5 20 21.5H8C7.44772 21.5 7 21.0523 7 20.5V13.5Z"
              stroke="white"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            <path d="M14 11V21.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
          <div>
            <span
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '18px',
                fontWeight: 800,
                letterSpacing: '-0.03em',
                color: 'var(--color-navy)',
              }}
            >
              SplitEasy
            </span>
          </div>
        </a>

        {/* Center: Navigation Links */}
        {hasHousehold && (
          <nav aria-label="Primary navigation" style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className="touch-target"
                  style={{
                    padding: '8px 14px',
                    borderRadius: 'var(--radius-sm)',
                    border: 'none',
                    backgroundColor: isActive ? 'var(--color-primary-subtle)' : 'transparent',
                    color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    fontSize: '14px',
                    fontWeight: isActive ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'background-color 150ms ease, color 150ms ease',
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        {/* Right: Storage status, Household Avatar, Settings */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            title="Data is stored on this device only"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '5px 10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--color-surface-secondary)',
              border: '1px solid var(--color-border)',
              fontSize: '12px',
              color: 'var(--color-text-secondary)',
            }}
          >
            <HardDrive size={13} />
            <span className="hide-on-xs">{statusLabel}</span>
          </div>

          {hasHousehold && (
            <>
              <Avatar name={householdName || 'H'} size={32} />
              <button
                type="button"
                onClick={onOpenSettings}
                aria-label="Household settings"
                className="touch-target"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '36px',
                  height: '36px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border)',
                  backgroundColor: 'var(--color-surface)',
                  color: 'var(--color-text-primary)',
                  cursor: 'pointer',
                }}
              >
                <Settings size={17} />
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
