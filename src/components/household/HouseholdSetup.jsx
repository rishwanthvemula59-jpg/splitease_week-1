import React, { useState } from 'react';
import { Plus, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button.jsx';
import { validateRoommate } from '../../utils/validation.js';

export function HouseholdSetup({ onCreateHousehold, onLoadDemo, storageError }) {
  const [flatName, setFlatName] = useState('');
  const [roommateInput, setRoommateInput] = useState('');
  const [roommates, setRoommates] = useState([]);
  const [error, setError] = useState('');

  const handleAddRoommate = (e) => {
    e?.preventDefault();
    const res = validateRoommate(
      roommateInput,
      roommates.map((name, idx) => ({ id: String(idx), name }))
    );
    if (!res.valid) {
      setError(res.error);
      return;
    }
    setRoommates((prev) => [...prev, res.trimmedName]);
    setRoommateInput('');
    setError('');
  };

  const handleRemoveRoommate = (index) => {
    setRoommates((prev) => prev.filter((_, i) => i !== index));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!flatName.trim()) {
      setError('Enter a name for your flat or household.');
      return;
    }
    if (roommates.length < 2) {
      setError('Add at least 2 roommates to start tracking shared expenses.');
      return;
    }
    onCreateHousehold(flatName.trim(), roommates);
  };

  return (
    <div
      style={{
        maxWidth: '560px',
        margin: '40px auto',
        padding: '0 16px',
      }}
    >
      <div className="card" style={{ padding: '28px 24px' }}>
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: 800, marginBottom: '8px' }}>
            Make shared living simpler.
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--color-text-secondary)' }}>
            Create your household and add your roommates to start tracking expenses together.
          </p>
        </div>

        {storageError && (
          <div
            role="alert"
            style={{
              padding: '10px 12px',
              borderRadius: 'var(--radius-sm)',
              backgroundColor: 'var(--color-warning-bg)',
              color: 'var(--color-warning)',
              fontSize: '13px',
              marginBottom: '16px',
            }}
          >
            {storageError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: '20px' }}>
            <label
              htmlFor="flat-name-input"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '6px',
                color: 'var(--color-text-primary)',
              }}
            >
              Household / Flat name
            </label>
            <input
              id="flat-name-input"
              type="text"
              value={flatName}
              onChange={(e) => {
                setFlatName(e.target.value);
                if (error) setError('');
              }}
              placeholder="e.g., Flat 302, Hostel Room 14"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-strong)',
                fontSize: '14px',
              }}
            />
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label
              htmlFor="setup-roommate-input"
              style={{
                display: 'block',
                fontSize: '13px',
                fontWeight: 600,
                marginBottom: '6px',
                color: 'var(--color-text-primary)',
              }}
            >
              Roommates ({roommates.length}/6) — minimum 2 required
            </label>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                id="setup-roommate-input"
                type="text"
                value={roommateInput}
                onChange={(e) => {
                  setRoommateInput(e.target.value);
                  if (error) setError('');
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddRoommate();
                  }
                }}
                placeholder="Enter roommate name"
                disabled={roommates.length >= 6}
                style={{
                  flex: 1,
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid var(--color-border-strong)',
                  fontSize: '14px',
                }}
              />
              <Button
                type="button"
                variant="secondary"
                onClick={handleAddRoommate}
                disabled={roommates.length >= 6}
              >
                <Plus size={16} />
                Add
              </Button>
            </div>
          </div>

          {roommates.length > 0 && (
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: '0 0 20px',
                display: 'flex',
                flexWrap: 'wrap',
                gap: '8px',
              }}
            >
              {roommates.map((name, index) => (
                <li
                  key={`${name}-${index}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '6px 10px',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'var(--color-primary-subtle)',
                    color: 'var(--color-navy)',
                    fontSize: '13px',
                    fontWeight: 500,
                  }}
                >
                  <span>{name}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveRoommate(index)}
                    aria-label={`Remove ${name}`}
                    style={{
                      display: 'inline-flex',
                      background: 'none',
                      border: 'none',
                      color: 'var(--color-text-secondary)',
                      cursor: 'pointer',
                      padding: '2px',
                    }}
                  >
                    <Trash2 size={13} />
                  </button>
                </li>
              ))}
            </ul>
          )}

          {error && (
            <p
              role="alert"
              style={{
                fontSize: '13px',
                color: 'var(--color-negative)',
                marginBottom: '16px',
              }}
            >
              {error}
            </p>
          )}

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '10px',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingTop: '8px',
              borderTop: '1px solid var(--color-border)',
            }}
          >
            <Button type="button" variant="subtle" onClick={onLoadDemo}>
              <Sparkles size={15} />
              Try Demo (Flat 302)
            </Button>
            <Button type="submit" variant="primary" size="lg">
              Get Started
              <ArrowRight size={16} />
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
