// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// SQL teaching model: sweep each shift start and end in time order to find the most shifts active at once.

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "sweep start and end times" },
  { number: 1094, title: "Car Pooling", relation: "similar_to", pattern: "a sweep with running counts" },
  { number: 56, title: "Merge Intervals", relation: "general_pattern", pattern: "sort intervals then sweep" },
];

const CODE = `def max_overlap(shifts):
    events = []
    for s, e in shifts:
        events.append((s, 1))
        events.append((e, -1))
    events.sort()
    active = 0
    best = 0
    for _, delta in events:
        active += delta
        best = max(best, active)
    return best
`;

export const template = {
  category: "Database",
  pattern: "Sweep events in time order",
  templateName: "sweep-overlap-count-sql",
  title: "Find overlapping shifts",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Interval end", text: "Process ends before starts when the end is exclusive." },
    { name: "Per employee", text: "Group the shifts by employee first when the count is per person." },
    { name: "Output", text: "Return the time of the peak when asked." },
  ],
  patterns: [
    { name: "Sweep line", text: "Starts add one and ends remove one in time order." },
    { name: "Running count", text: "The count is the active shift total at each point." },
    { name: "Peak", text: "The answer is the highest running count." },
  ],
};
