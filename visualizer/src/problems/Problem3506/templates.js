// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The similar entries are general patterns, not verified matches for this algorithm.

const SIMILAR = [
  { number: 621, title: "Task Scheduler", relation: "general_pattern", pattern: "a heap orders the next job" },
  { number: 1046, title: "Last Stone Weight", relation: "general_pattern", pattern: "repeatedly pop the largest from a heap" },
];

const CODE = "def eliminate_time(strains, time):\n    heap = [(-s, i) for i, s in enumerate(strains)]\n    heapify(heap)\n    clock = 0\n    while heap:\n        clock += time\n        _, i = heappop(heap)\n    return clock\n";

export const template = {
  category: "Heap",
  pattern: "Time to clear strains with a heap",
  templateName: "heap-strain-time",
  title: "Find Time Required to Eliminate Bacterial Strains",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Order", text: "The heap picks the next strain." },
    { name: "Clock", text: "Each step adds time." },
    { name: "Answer", text: "The final clock is the answer." },
  ],
  patterns: [
    { name: "Priority order", text: "Pick by a rule." },
    { name: "Clock sum", text: "Add time per step." },
    { name: "Heap pops", text: "Each pop is one step." },
  ],
};
