// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "sweep events in order and track the open count" },
  { number: 56, title: "Merge Intervals", relation: "general_pattern", pattern: "sort intervals by their start" },
];

const CODE = "def max_intersections(segments):\n    events = []\n    for start, end in segments:\n        events.append((start, 1))\n        events.append((end, -1))\n    events.sort(key=lambda e: (e[0], e[1]))   # closes before opens at a tie\n    open_now = best = 0\n    for _, delta in events:\n        open_now += delta\n        best = max(best, open_now)\n    return best\n";

export const template = {
  category: "Sweep Line",
  pattern: "Count the most overlapping segments",
  templateName: "sweep-max-overlap",
  title: "Maximum Number of Intersections on the Chart",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Event", text: "Each segment gives a start and an end event." },
    { name: "Tie", text: "At equal positions, ends come before starts." },
    { name: "Peak", text: "The answer is the largest count of open segments." },
  ],
  patterns: [
    { name: "Sweep", text: "Walk the events in order." },
    { name: "Running count", text: "Add one for a start, subtract one for an end." },
    { name: "Sort ties", text: "The tie rule decides touching segments." },
  ],
};
