// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Sliding window per key.
const CODE = "def alerts(names, times):\n    by_name = defaultdict(list)\n    for name, t in zip(names, times):\n        by_name[name].append(to_minutes(t))\n    out = []\n    for name, ts in by_name.items():\n        ts.sort()\n        for i in range(len(ts) - 2):\n            if ts[i + 2] - ts[i] <= 60:\n                out.append(name)\n                break\n    return sorted(out)\n";

export const template = {
  category: 'Hash Map',
  pattern: 'Sliding window per key',
  templateName: 'sliding-window-per-key',
  title: 'Alert Using Same Key-Card Three or More Times in a One Hour Period',
  similarProblems: [
    { number: 359, title: 'Logger Rate Limiter', relation: 'general_pattern', pattern: 'time-window rule per key' },
    { number: 539, title: 'Minimum Time Difference', relation: 'similar_to', pattern: 'convert clock times to minutes and compare sorted neighbours' },
    { number: 219, title: 'Contains Duplicate II', relation: 'general_pattern', pattern: 'a sliding window keyed by value' },
  ],
  code: CODE,
  commonChanges: [
    { name: "Window size", text: "The rule is three events, so the window checks index i and i+2." },
    { name: "Time format", text: "Times become minutes so the subtraction is simple." },
    { name: "Output", text: "Each name appears once, sorted alphabetically." },
  ],
  patterns: [
    { name: "Group then scan", text: "Split by key first, then look at one key at a time." },
    { name: "Sorted timestamps", text: "After sorting, the closest triple is always adjacent." },
    { name: "Early stop", text: "Stop scanning a key once one window passes." },
  ],
};
