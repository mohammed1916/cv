// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy pairing: fastest processors take the largest task groups.

const SIMILAR = [
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'spread work across slots with a greedy bound' },
  { number: 1834, title: 'Single-Threaded CPU', relation: 'similar_to', pattern: 'process tasks in order using a heap of available work' },
];

const CODE = `def min_processing_time(processor_time, tasks):
    processors = sorted(processor_time)           # earliest-free processors first
    tasks = sorted(tasks, reverse=True)           # longest tasks first
    best = 0
    for i, start in enumerate(processors):
        group = tasks[4 * i : 4 * i + 4]          # each processor runs four tasks
        best = max(best, start + max(group))
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Pair sorted resources with sorted demands',
  templateName: 'sorted-pairing-groups',
  title: 'Minimum processing time',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Group size', text: 'Change the slice width to match how many tasks each resource runs.' },
    { name: 'Ready time', text: 'Add each resource ready time to its start value before taking the maximum.' },
  ],
  patterns: [
    { name: 'Sort both sides', text: 'Pairing the earliest resource with the largest demand keeps the worst finish time small.' },
    { name: 'Max of groups', text: 'The finish time of a resource is its start plus its slowest assigned task.' },
  ],
};
