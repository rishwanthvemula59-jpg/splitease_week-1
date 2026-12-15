export const STORAGE_KEY = 'spliteasy:v1';
export const SCHEMA_VERSION = 1;

export function createEmptyState() {
  return {
    schemaVersion: SCHEMA_VERSION,
    household: null,
    roommates: [],
    expenses: [],
  };
}

function isValidStateShape(data) {
  if (!data || typeof data !== 'object') return false;
  if (data.schemaVersion !== SCHEMA_VERSION) return false;
  if (data.household !== null && (typeof data.household !== 'object' || !data.household.name)) {
    return false;
  }
  if (!Array.isArray(data.roommates) || !Array.isArray(data.expenses)) {
    return false;
  }
  return true;
}

export function loadHouseholdState() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { state: createEmptyState(), status: 'unavailable', error: null };
    }
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { state: createEmptyState(), status: 'saved', error: null };
    }
    const parsed = JSON.parse(raw);
    if (!isValidStateShape(parsed)) {
      return {
        state: createEmptyState(),
        status: 'corrupted',
        error: 'Saved household data is invalid or from an unsupported version.',
      };
    }
    return { state: parsed, status: 'saved', error: null };
  } catch {
    return {
      state: createEmptyState(),
      status: 'corrupted',
      error: 'Could not read saved household data.',
    };
  }
}

export function saveHouseholdState(state) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ok: false, status: 'unavailable' };
    }
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return { ok: true, status: 'saved' };
  } catch {
    return { ok: false, status: 'error' };
  }
}

export function clearHouseholdState() {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(STORAGE_KEY);
    }
    return true;
  } catch {
    return false;
  }
}
