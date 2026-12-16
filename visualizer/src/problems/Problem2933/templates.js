// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1604, title: "Alert Using Same Key-Card Three or More Times in a One Hour Period", relation: "similar_to", pattern: "sort events by key and time, then scan windows" },
  { number: 219, title: "Contains Duplicate II", relation: "general_pattern", pattern: "a window of recent items per key" },
];

const CODE = "def high_access(access):\n    by_user = defaultdict(list)\n    for user, t in access:\n        by_user[user].append(to_minutes(t))\n    out = []\n    for user, ts in by_user.items():\n        ts.sort()\n        for i in range(len(ts) - 2):\n            if ts[i + 2] - ts[i] < 60:\n                out.append(user)\n                break\n    return out\n";

export const template = {
  category: "Sliding Window",
  pattern: "Windows grouped by an employee key",
  templateName: "window-per-key-count",
  title: "High-Access Employees",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Key", text: "Events are grouped per employee." },
    { name: "Window", text: "Three events within sixty minutes count as high access." },
    { name: "Output", text: "Each qualifying employee is listed once." },
  ],
  patterns: [
    { name: "Group then window", text: "Split by key, then slide over time." },
    { name: "Sorted times", text: "Sorting exposes the closest triple." },
    { name: "Early exit", text: "Stop once one window qualifies." },
  ],
};
