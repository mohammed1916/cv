// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy time-sweep: sort tasks by deadline, then fill the latest useful seconds.

const SIMILAR = [
  { number: 1235, title: 'Maximum Profit in Job Scheduling', relation: 'similar_to', pattern: 'sort by deadline and choose intervals greedily' },
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'schedule by deadlines and idle time' },
];

const CODE = `def min_on_seconds(tasks):
    tasks = sorted(tasks, key=lambda t: t[1])
    on = [False] * 2001
    for start, end, duration in tasks:
        already = sum(on[start:end + 1])
        need = duration - already
        # switch on the latest free seconds, which keeps earlier slots open for later tasks
        t = end
        while need > 0 and t >= start:
            if not on[t]:
                on[t] = True
                need -= 1
            t -= 1
    return sum(on)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Latest-slot sweep',
  templateName: 'deadline-sort-fill-latest',
  title: 'Minimum time to complete all tasks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Time range', text: 'Change the size of the time array when the bounds change.' },
    { name: 'Overlap count', text: 'Count already-on seconds inside each task window before filling.' },
  ],
  patterns: [
    { name: 'Sort by end', text: 'Handle tasks with earlier deadlines first.' },
    { name: 'Fill from the right', text: 'Use the latest free seconds so later tasks still find room.' },
  ],
};
