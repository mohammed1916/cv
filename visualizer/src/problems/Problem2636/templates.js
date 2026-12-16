// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: bounded concurrent promises. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2627, title: "Debounce", relation: "similar_to", pattern: "timing rules over calls" },
  { number: 2637, title: "Promise Time Limit", relation: "similar_to", pattern: "wrapping a promise with a time bound" },
];

const CODE = "def pool_total_time(limit, durations):\n    now = 0\n    nxt = 0\n    running = []\n    def start():\n        nonlocal nxt\n        running.append(now + durations[nxt])\n        nxt += 1\n    while len(running) < limit and nxt < len(durations):\n        start()\n    while running:\n        running.sort()\n        now = running.pop(0)\n        while len(running) < limit and nxt < len(durations):\n            start()\n    return now\n";

export const template = {
  category: "Promises",
  pattern: "Bounded concurrent promises",
  templateName: "bounded-promise-pool",
  title: "Promise Pool",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Pool size", text: "At most a fixed number of promises run at once." },
    { name: "Next task", text: "When one finishes, the next task starts." },
    { name: "Result", text: "The pool resolves after all tasks finish." },
  ],
  patterns: [
    { name: "Start on finish", text: "Each completion starts the next task." },
    { name: "Count running", text: "Track how many are active." },
  ],
};
