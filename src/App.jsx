import React, { useState, useMemo, useCallback } from 'react';
import { MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { useHousehold } from './hooks/useHousehold.js';
import {
  calculateTotalExpenses,
  calculateEqualShare,
  calculateRoommateBalances,
  calculateCategoryTotals,
  calculateOutstandingAmount,
} from './utils/calculations.js';
import { generateSettlements } from './utils/settlements.js';
import { Header } from './components/layout/Header.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { HouseholdSetup } from './components/household/HouseholdSetup.jsx';
import { HouseholdHeader } from './components/household/HouseholdHeader.jsx';
import { SettingsDialog } from './components/household/SettingsDialog.jsx';
import { SummaryCards } from './components/dashboard/SummaryCards.jsx';
import { BalancePanel } from './components/dashboard/BalancePanel.jsx';
import { SettlementPanel } from './components/dashboard/SettlementPanel.jsx';
import { CategoryBreakdown } from './components/dashboard/CategoryBreakdown.jsx';
import { ExpenseHistory } from './components/expenses/ExpenseHistory.jsx';
import { ExpenseDialog } from './components/expenses/ExpenseDialog.jsx';
import { Toast } from './components/ui/Toast.jsx';

export default function App() {
  const shouldReduceMotion = useReducedMotion();
  const {
    state,
    storageStatus,
    storageError,
    createHousehold,
    loadDemo,
    updateHouseholdName,
    renameRoommate,
    addExpense,
    updateExpense,
    deleteExpense,
    resetHousehold,
  } = useHousehold();

  const [activeSection, setActiveSection] = useState('overview');
  const [expenseDialogOpen, setExpenseDialogOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  const hasHousehold = Boolean(state.household && state.roommates.length >= 2);

  // Derived financial state (never stored in React state)
  const totalExpenses = useMemo(
    () => calculateTotalExpenses(state.expenses),
    [state.expenses]
  );

  const equalShare = useMemo(
    () => calculateEqualShare(totalExpenses, state.roommates.length),
    [totalExpenses, state.roommates.length]
  );

  const balances = useMemo(
    () => calculateRoommateBalances(state.expenses, state.roommates),
    [state.expenses, state.roommates]
  );

  const outstandingAmount = useMemo(
    () => calculateOutstandingAmount(balances),
    [balances]
  );

  const settlements = useMemo(
    () => generateSettlements(balances),
    [balances]
  );

  const categoryTotals = useMemo(
    () => calculateCategoryTotals(state.expenses),
    [state.expenses]
  );

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    window.scrollTo({ top: 0, behavior: shouldReduceMotion ? 'auto' : 'smooth' });
  };

  const handleOpenAddExpense = () => {
    setEditingExpense(null);
    setExpenseDialogOpen(true);
  };

  const handleOpenEditExpense = (expense) => {
    setEditingExpense(expense);
    setExpenseDialogOpen(true);
  };

  const handleExpenseSubmit = (sanitizedData) => {
    if (editingExpense) {
      updateExpense(editingExpense.id, sanitizedData);
      showToast('Expense updated.');
    } else {
      addExpense(sanitizedData);
      showToast('Expense added.');
    }
  };

  const handleDeleteExpense = (id) => {
    deleteExpense(id);
    showToast('Expense deleted.');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Header
          householdName={state.household?.name}
          storageStatus={storageStatus}
          activeSection={activeSection}
          onNavigate={handleNavigate}
          onOpenSettings={() => setSettingsOpen(true)}
          hasHousehold={hasHousehold}
        />

        <main style={{ flex: 1 }}>
          {!hasHousehold ? (
            <HouseholdSetup
              onCreateHousehold={(name, roommates) => {
                createHousehold(name, roommates);
                showToast(`Welcome to ${name}!`);
              }}
              onLoadDemo={() => {
                loadDemo();
                showToast('Loaded Flat 302 demo household.');
              }}
              storageError={storageError}
            />
          ) : (
            <motion.div
              className="container"
              initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
            >
              <HouseholdHeader
                householdName={state.household.name}
                roommateCount={state.roommates.length}
                onEditHousehold={() => setSettingsOpen(true)}
                onAddExpense={handleOpenAddExpense}
              />

              {activeSection === 'overview' && (
                <>
                  <SummaryCards
                    totalExpenses={totalExpenses}
                    equalShare={equalShare}
                    roommateCount={state.roommates.length}
                    outstandingAmount={outstandingAmount}
                  />
                  <div className="dashboard-grid">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <CategoryBreakdown categoryTotals={categoryTotals} />
                      <SettlementPanel
                        householdName={state.household.name}
                        settlements={settlements}
                        onShowToast={showToast}
                      />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                      <BalancePanel balances={balances} />
                    </div>
                  </div>
                </>
              )}

              {activeSection === 'expenses' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <ExpenseHistory
                    expenses={state.expenses}
                    roommates={state.roommates}
                    onAddExpense={handleOpenAddExpense}
                    onEditExpense={handleOpenEditExpense}
                    onDeleteExpense={handleDeleteExpense}
                  />
                </div>
              )}

              {activeSection === 'roommates' && (
                <div className="dashboard-grid">
                  <BalancePanel balances={balances} />
                  <SettlementPanel
                    householdName={state.household.name}
                    settlements={settlements}
                    onShowToast={showToast}
                  />
                </div>
              )}
            </motion.div>
          )}
        </main>

        <Footer />

        <ExpenseDialog
          open={expenseDialogOpen}
          onClose={() => setExpenseDialogOpen(false)}
          roommates={state.roommates}
          initialExpense={editingExpense}
          onSubmit={handleExpenseSubmit}
        />

        {hasHousehold && (
          <SettingsDialog
            open={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            state={state}
            balances={balances}
            totalExpenses={totalExpenses}
            onUpdateHouseholdName={updateHouseholdName}
            onRenameRoommate={renameRoommate}
            onResetHousehold={resetHousehold}
            onShowToast={showToast}
          />
        )}

        <Toast toast={toast} onDismiss={() => setToast(null)} />
      </div>
    </MotionConfig>
  );
}
