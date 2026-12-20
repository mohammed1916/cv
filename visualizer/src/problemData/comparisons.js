import { useEffect, useState } from 'react';

// Pairwise comparisons of a problem with its similar problems (public/generated/comparisons.json, written by
// scripts/compare-solutions.py). Fetched once when a template is shown; until it arrives the comparison UI
// renders without the pair data and fills in when it loads.
let table = null;
let pending = null;

export function loadComparisons() {
  if (table) return Promise.resolve(table);
  if (!pending) {
    pending = fetch('/generated/comparisons.json')
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then(data => { table = data; return data; })
      .catch(error => { pending = null; throw error; });
  }
  return pending;
}

export function useComparisons() {
  const [data, setData] = useState(table);
  useEffect(() => {
    if (data) return undefined;
    let live = true;
    loadComparisons().then(loaded => { if (live) setData(loaded); }, () => {});
    return () => { live = false; };
  }, [data]);
  return data;
}
