import { useEffect, useState } from 'react';

// Feature flags stored on this device. Prerequisites (learning map, prerequisite drawer,
// mastery quest) are off unless the user turns them on in Settings.
const PREREQUISITES_KEY = 'cpviz.flag.prerequisites';
const PREREQUISITES_EVENT = 'cpviz-prerequisites-flag';

export function prerequisitesEnabled() {
  try { return window.localStorage.getItem(PREREQUISITES_KEY) === 'on'; } catch { return false; }
}

export function setPrerequisitesEnabled(enabled) {
  try { window.localStorage.setItem(PREREQUISITES_KEY, enabled ? 'on' : 'off'); } catch { /* Session-only value. */ }
  window.dispatchEvent(new CustomEvent(PREREQUISITES_EVENT, { detail: enabled }));
}

// Re-renders when the flag changes anywhere in the page.
export function usePrerequisitesEnabled() {
  const [enabled, setEnabled] = useState(prerequisitesEnabled);
  useEffect(() => {
    const sync = event => setEnabled(Boolean(event.detail));
    window.addEventListener(PREREQUISITES_EVENT, sync);
    return () => window.removeEventListener(PREREQUISITES_EVENT, sync);
  }, []);
  return enabled;
}
