import React, { useState, useEffect } from 'react';
import { Download, Copy, RotateCcw, Check } from 'lucide-react';
import { Dialog } from '../ui/Dialog.jsx';
import { Button } from '../ui/Button.jsx';
import { ConfirmDialog } from '../ui/ConfirmDialog.jsx';
import { validateRoommate } from '../../utils/validation.js';
import {
  exportHouseholdJSON,
  exportExpensesCSV,
  buildExpenseSummaryText,
} from '../../utils/export.js';

export function SettingsDialog({
  open,
  onClose,
  state,
  balances,
  totalExpenses,
  onUpdateHouseholdName,
  onRenameRoommate,
  onResetHousehold,
  onShowToast,
}) {
  const [flatName, setFlatName] = useState(state?.household?.name || '');
  const [roommateNames, setRoommateNames] = useState({});
  const [error, setError] = useState('');
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  useEffect(() => {
    if (open && state?.household) {
      setFlatName(state.household.name);
      const map = {};
      state.roommates.forEach((r) => {
        map[r.id] = r.name;
      });
      setRoommateNames(map);
      setError('');
    }
  }, [open, state]);

  const handleSave = (e) => {
    e.preventDefault();
    if (!flatName.trim()) {
      setError('Household name cannot be empty.');
      return;
    }

    // Validate all roommate names
    const updatedList = state.roommates.map((r) => ({
      id: r.id,
      name: (roommateNames[r.id] ?? r.name).trim(),
    }));

    for (const item of updatedList) {
      const check = validateRoommate(item.name, updatedList, item.id);
      if (!check.valid) {
        setError(check.error);
        return;
      }
    }

    onUpdateHouseholdName(flatName.trim());
    updatedList.forEach((item) => {
      const original = state.roommates.find((r) => r.id === item.id);
      if (original && original.name !== item.name) {
        onRenameRoommate(item.id, item.name);
      }
    });

    onShowToast('Household settings updated.');
    onClose();
  };

  const handleCopySummary = async () => {
    const text = buildExpenseSummaryText(
      state?.household?.name || 'Household',
      totalExpenses,
      balances
    );
    try {
      await navigator.clipboard.writeText(text);
      onShowToast('Expense summary copied to clipboard.');
    } catch {
      onShowToast('Could not copy to clipboard.', 'error');
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        title="Household Settings"
        description="Manage your flat name, roommate names, data exports, or reset."
        maxWidth={500}
      >
        <form onSubmit={handleSave}>
          <div style={{ marginBottom: '18px' }}>
            <label
              htmlFor="settings-flat-name"
              style={{ display: 'block', fontSize: '13px', fontWeight: 600, marginBottom: '6px' }}
            >
              Flat / Household Name
            </label>
            <input
              id="settings-flat-name"
              type="text"
              value={flatName}
              onChange={(e) => {
                setFlatName(e.target.value);
                if (error) setError('');
              }}
              style={{
                width: '100%',
                padding: '9px 12px',
                borderRadius: 'var(--radius-sm)',
                border: '1px solid var(--color-border-strong)',
                fontSize: '14px',
              }}
            />
          </div>

          <div style={{ marginBottom: '18px' }}>
            <div style={{ fontSize: '13px', fontWeight: 600, marginBottom: '8px' }}>
              Roommate Names
            </div>
            <div style={{ display: 'grid', gap: '8px' }}>
              {state?.roommates?.map((r) => (
                <input
                  key={r.id}
                  type="text"
                  aria-label={`Rename ${r.name}`}
                  value={roommateNames[r.id] ?? r.name}
                  onChange={(e) => {
                    setRoommateNames((prev) => ({ ...prev, [r.id]: e.target.value }));
                    if (error) setError('');
                  }}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--color-border-strong)',
                    fontSize: '14px',
                  }}
                />
              ))}
            </div>
            {state?.expenses?.length > 0 && (
              <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '6px' }}>
                Adding or removing roommates is locked while expenses exist to preserve financial integrity.
              </p>
            )}
          </div>

          {error && (
            <p role="alert" style={{ fontSize: '13px', color: 'var(--color-negative)', marginBottom: '12px' }}>
              {error}
            </p>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginBottom: '20px' }}>
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              <Check size={15} />
              Save Changes
            </Button>
          </div>
        </form>

        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            paddingTop: '16px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
          }}
        >
          <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-text-primary)' }}>
            Data & Export
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => exportHouseholdJSON(state)}
            >
              <Download size={14} />
              Export JSON
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => exportExpensesCSV(state.expenses, state.roommates)}
            >
              <Download size={14} />
              Export CSV
            </Button>
            <Button variant="secondary" size="sm" onClick={handleCopySummary}>
              <Copy size={14} />
              Copy Summary
            </Button>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid var(--color-border)',
            marginTop: '16px',
            paddingTop: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-negative)' }}>
              Reset Household
            </div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
              Clears all expenses and roommates from this device.
            </div>
          </div>
          <Button variant="danger" size="sm" onClick={() => setConfirmResetOpen(true)}>
            <RotateCcw size={14} />
            Reset
          </Button>
        </div>
      </Dialog>

      <ConfirmDialog
        open={confirmResetOpen}
        onClose={() => setConfirmResetOpen(false)}
        onConfirm={() => {
          onResetHousehold();
          onClose();
          onShowToast('Household has been reset.');
        }}
        title="Reset household?"
        message="This will permanently delete all recorded expenses and roommates from this device. This action cannot be undone."
        confirmLabel="Reset Household"
      />
    </>
  );
}
