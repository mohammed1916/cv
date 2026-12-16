// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 253, title: "Meeting Rooms II", relation: "similar_to", pattern: "sweep start and end events for the peak overlap" },
  { number: 56, title: "Merge Intervals", relation: "similar_to", pattern: "merge overlapping intervals to measure covered time" },
  { number: 1094, title: "Car Pooling", relation: "similar_to", pattern: "running load over sorted events" },
];

const CODE = `def task_summary(tasks):
    # tasks: list of (start, end) for one employee
    tasks = sorted(tasks)
    covered = 0
    block_start, block_end = tasks[0]
    for start, end in tasks[1:]:
        if start >= block_end:                  # a gap closes the current block
            covered += block_end - block_start
            block_start, block_end = start, end
        else:
            block_end = max(block_end, end)
    covered += block_end - block_start
    events = []
    for start, end in tasks:
        events.append((start, 1))
        events.append((end, -1))
    events.sort()                                # at a tie, -1 sorts before +1
    cur = peak = 0
    for _, delta in events:
        cur += delta
        peak = max(peak, cur)
    return covered, peak
`;

export const template = {
  category: 'Sweep Line',
  pattern: 'Start and end events',
  templateName: 'event-sweep-overlap',
  title: 'Employee task duration and concurrent tasks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Touching tasks", text: "Decide whether a task ending at t overlaps one starting at t; here it does not, so ends sort before starts." },
    { name: "Total versus covered", text: "Sum raw lengths for total work, or merge first to count time covered once." },
    { name: "Per employee", text: "Group by employee first; the sweep and merge run inside each group." },
  ],
  patterns: [
    { name: "Merge by start", text: "Sort tasks by start and extend the current block while the next one begins before it ends." },
    { name: "Event sweep", text: "Plus one at a start and minus one at an end; the maximum running value is the peak." },
    { name: "Group independence", text: "Each employee is its own small problem." },
  ],
};
