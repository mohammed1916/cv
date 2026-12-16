// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the concurrency sweep: turn each task into start and end events, then sweep to find the peak overlap.

const SIMILAR = [
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'sweep sorted start and end events to count overlap' },
];

const CODE = `# Sketch in Python: tasks are (start, end) pairs.
def max_concurrent(tasks):
    events = []
    for start, end in tasks:
        events.append((start, 1))
        events.append((end, -1))
    events.sort(key=lambda e: (e[0], e[1]))   # ends before starts at the same time
    cur = best = 0
    for _, delta in events:
        cur += delta
        best = max(best, cur)
    return best
`;

export const template = {
  category: 'Sweep Line',
  pattern: 'Start and end events',
  templateName: 'event-sweep-overlap',
  title: 'Employee task duration and concurrent tasks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie order', text: 'Change the tie order so an ending task frees its slot first or last as the statement says.' },
    { name: 'Output', text: 'Return the duration per employee instead of the peak when the question asks for it.' },
  ],
  patterns: [
    { name: 'Sweep line', text: 'Each event moves the current count up or down.' },
    { name: 'Peak', text: 'The maximum running count is the answer for concurrency.' },
  ],
};
