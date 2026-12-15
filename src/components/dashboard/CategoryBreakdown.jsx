import React, { useState } from 'react';
import { CATEGORY_MAP } from '../../constants/categories.js';
import { formatCurrency } from '../../utils/currency.js';

export function CategoryBreakdown({ categoryTotals = [] }) {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  if (categoryTotals.length === 0) {
    return null;
  }

  const activeId = hoveredCategory || selectedCategory;
  const activeItem = activeId
    ? categoryTotals.find((item) => item.category === activeId)
    : null;
  const activeMeta = activeItem
    ? CATEGORY_MAP[activeItem.category] || { label: activeItem.category, color: '#94A3B8' }
    : null;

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
          <h2 style={{ fontSize: '18px', fontWeight: 700 }}>Spending by Category</h2>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>
            Hover or click a segment to inspect category share
          </p>
        </div>

        {activeItem && activeMeta && (
          <div
            className="tabular-nums"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 10px',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'var(--color-primary-subtle)',
              color: 'var(--color-navy)',
              fontSize: '12px',
              fontWeight: 600,
              whiteSpace: 'nowrap',
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: '8px',
                height: '8px',
                borderRadius: '50%',
                backgroundColor: activeMeta.color,
              }}
            />
            <span>
              {activeMeta.label} {activeItem.percentage.toFixed(0)}% ({formatCurrency(activeItem.amountInPaise)})
            </span>
          </div>
        )}
      </div>

      {/* Horizontal segmented bar */}
      <div
        role="group"
        aria-label="Category spending distribution bar"
        style={{
          display: 'flex',
          height: '12px',
          width: '100%',
          borderRadius: 'var(--radius-full)',
          overflow: 'hidden',
          backgroundColor: 'var(--color-surface-secondary)',
          marginBottom: '16px',
          gap: '2px',
        }}
      >
        {categoryTotals.map((item) => {
          const cat = CATEGORY_MAP[item.category] || { label: item.category, color: '#94A3B8' };
          const isActive = activeId === item.category;
          const isDimmed = activeId && !isActive;

          return (
            <button
              key={item.category}
              type="button"
              onMouseEnter={() => setHoveredCategory(item.category)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() =>
                setSelectedCategory((prev) => (prev === item.category ? null : item.category))
              }
              title={`${cat.label}: ${item.percentage.toFixed(1)}%`}
              aria-label={`${cat.label}: ${item.percentage.toFixed(0)}%, ${formatCurrency(item.amountInPaise)}`}
              style={{
                width: `${Math.max(item.percentage, 2)}%`,
                height: '100%',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                backgroundColor: cat.color,
                opacity: isDimmed ? 0.35 : 1,
                transform: isActive ? 'scaleY(1.15)' : 'scaleY(1)',
                transition: 'width 250ms ease, opacity 150ms ease, transform 150ms ease',
              }}
            />
          );
        })}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {categoryTotals.map((item) => {
          const cat = CATEGORY_MAP[item.category] || { label: item.category, color: '#94A3B8' };
          const isActive = activeId === item.category;

          return (
            <button
              key={item.category}
              type="button"
              onMouseEnter={() => setHoveredCategory(item.category)}
              onMouseLeave={() => setHoveredCategory(null)}
              onClick={() =>
                setSelectedCategory((prev) => (prev === item.category ? null : item.category))
              }
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                width: '100%',
                padding: '6px 8px',
                borderRadius: 'var(--radius-sm)',
                border: 'none',
                backgroundColor: isActive ? 'var(--color-primary-subtle)' : 'transparent',
                cursor: 'pointer',
                fontSize: '13px',
                transition: 'background-color 150ms ease',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span
                  aria-hidden="true"
                  style={{
                    width: '10px',
                    height: '10px',
                    borderRadius: '2px',
                    backgroundColor: cat.color,
                    display: 'inline-block',
                  }}
                />
                <span style={{ fontWeight: isActive ? 600 : 500, color: 'var(--color-text-primary)' }}>
                  {cat.label}
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span className="tabular-nums" style={{ fontWeight: 600, color: 'var(--color-navy)' }}>
                  {formatCurrency(item.amountInPaise)}
                </span>
                <span
                  className="tabular-nums"
                  style={{
                    fontSize: '12px',
                    color: isActive ? 'var(--color-primary)' : 'var(--color-text-secondary)',
                    fontWeight: isActive ? 600 : 400,
                    minWidth: '42px',
                    textAlign: 'right',
                  }}
                >
                  {item.percentage.toFixed(0)}%
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
