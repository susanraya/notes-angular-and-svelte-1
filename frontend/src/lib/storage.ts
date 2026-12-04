// Browser-local persistence for notes (AC-018, AC-019).
//
// Every note lives only in this browser's own localStorage, under its own key. There is no
// server, no sync and no cross-device reach: a different browser or a different device has its
// own separate localStorage, so it never sees what was saved here (AC-019). Within the same
// browser, values written here are read back unchanged on the next visit (AC-018).

/** Reads a JSON value previously saved under `key`, or `fallback` if there is none yet. */
export function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    // Storage unavailable (private mode, quota exceeded, corrupt value): use the caller's fallback.
  }
  return fallback;
}

/** Saves a JSON value under `key` in this browser's local storage. */
export function saveToStorage<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: the change just won't persist across a reload.
  }
}

/** Removes any value saved under `key` in this browser's local storage. */
export function clearStorageKey(key: string): void {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Storage unavailable: nothing to remove.
  }
}
