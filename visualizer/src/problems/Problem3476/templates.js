// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a greedy match of workers to the most profitable tasks, with one extra worker tested per task.

const SIMILAR = [
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'greedy choice by a priority, with counts per group' },
  { number: 1235, title: 'Maximum Profit in Job Scheduling', relation: 'similar_to', pattern: 'best profit from a set of jobs with a choice per job' },
];

const CODE = `def max_profit_assignment(skills, tasks, extra_worker):
    # tasks: (skill, profit); each worker takes at most one task with a matching skill
    best = {}
    for skill, profit in sorted(tasks, key=lambda t: -t[1]):
        best.setdefault(skill, []).append(profit)
    total = 0
    for skill, profits in best.items():
        count = skills.count(skill)
        total += sum(sorted(profits, reverse=True)[:count])
    return total
`;

export const template = {
  category: 'Greedy',
  pattern: 'Match by most profitable task',
  templateName: 'greedy-profit-match',
  title: 'Profit from assigning workers to tasks',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Extra worker', text: 'Test each task with one more worker and keep the best result.' },
    { name: 'Matching rule', text: 'Change the skill match when a worker can cover a range of skills.' },
    { name: 'Limit', text: 'Cap how many tasks one worker may take.' },
  ],
  patterns: [
    { name: 'Group by key', text: 'Tasks are grouped by skill so each group is matched on its own.' },
    { name: 'Greedy top picks', text: 'The most profitable tasks are taken first within each group.' },
  ],
};
