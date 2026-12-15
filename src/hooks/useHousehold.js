import { useState, useEffect, useCallback } from 'react';
import {
  loadHouseholdState,
  saveHouseholdState,
  clearHouseholdState,
  createEmptyState,
  SCHEMA_VERSION,
} from '../utils/storage.js';
import { createDemoState } from '../constants/demoData.js';

function generateId(prefix) {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function useHousehold() {
  const [initial] = useState(() => loadHouseholdState());
  const [state, setState] = useState(initial.state);
  const [storageStatus, setStorageStatus] = useState(initial.status);
  const [storageError, setStorageError] = useState(initial.error);

  useEffect(() => {
    if (storageStatus === 'corrupted' && !state.household) {
      // Do not overwrite corrupted storage until user explicitly acts
      return;
    }
    const res = saveHouseholdState(state);
    setStorageStatus(res.status);
  }, [state, storageStatus]);

  const createHousehold = useCallback((name, roommateNames) => {
    const now = new Date().toISOString();
    const roommates = roommateNames.map((rName) => ({
      id: generateId('rm'),
      name: rName.trim(),
      createdAt: now,
    }));
    setStorageError(null);
    setStorageStatus('saved');
    setState({
      schemaVersion: SCHEMA_VERSION,
      household: {
        id: generateId('hh'),
        name: name.trim(),
        createdAt: now,
      },
      roommates,
      expenses: [],
    });
  }, []);

  const loadDemo = useCallback(() => {
    setStorageError(null);
    setStorageStatus('saved');
    setState(createDemoState());
  }, []);

  const updateHouseholdName = useCallback((newName) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      household: prev.household ? { ...prev.household, name: trimmed } : prev.household,
    }));
  }, []);

  const addRoommate = useCallback((name) => {
    const now = new Date().toISOString();
    setState((prev) => {
      if (prev.expenses.length > 0 || prev.roommates.length >= 6) return prev;
      return {
        ...prev,
        roommates: [
          ...prev.roommates,
          { id: generateId('rm'), name: name.trim(), createdAt: now },
        ],
      };
    });
  }, []);

  const renameRoommate = useCallback((id, newName) => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      roommates: prev.roommates.map((r) => (r.id === id ? { ...r, name: trimmed } : r)),
    }));
  }, []);

  const removeRoommate = useCallback((id) => {
    setState((prev) => {
      if (prev.expenses.length > 0) return prev;
      return {
        ...prev,
        roommates: prev.roommates.filter((r) => r.id !== id),
      };
    });
  }, []);

  const addExpense = useCallback((expenseData) => {
    const now = new Date().toISOString();
    const newExpense = {
      id: generateId('exp'),
      description: expenseData.description,
      category: expenseData.category,
      amountInPaise: expenseData.amountInPaise,
      paidBy: expenseData.paidBy,
      participantIds: expenseData.participantIds,
      expenseDate: expenseData.expenseDate,
      createdAt: now,
      updatedAt: now,
    };
    setState((prev) => ({
      ...prev,
      expenses: [newExpense, ...prev.expenses],
    }));
    return newExpense;
  }, []);

  const updateExpense = useCallback((id, expenseData) => {
    const now = new Date().toISOString();
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.map((exp) =>
        exp.id === id
          ? {
              ...exp,
              description: expenseData.description,
              category: expenseData.category,
              amountInPaise: expenseData.amountInPaise,
              paidBy: expenseData.paidBy,
              participantIds: expenseData.participantIds,
              expenseDate: expenseData.expenseDate,
              updatedAt: now,
            }
          : exp
      ),
    }));
  }, []);

  const deleteExpense = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((exp) => exp.id !== id),
    }));
  }, []);

  const resetHousehold = useCallback(() => {
    clearHouseholdState();
    setStorageError(null);
    setStorageStatus('saved');
    setState(createEmptyState());
  }, []);

  return {
    state,
    storageStatus,
    storageError,
    createHousehold,
    loadDemo,
    updateHouseholdName,
    addRoommate,
    renameRoommate,
    removeRoommate,
    addExpense,
    updateExpense,
    deleteExpense,
    resetHousehold,
  };
}
