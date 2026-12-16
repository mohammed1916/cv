// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the shift simulation: each shift reduces the front task and carries the remainder forward.

const SIMILAR = [
  { number: 621, title: 'Task Scheduler', relation: 'similar_to', pattern: 'simulate tasks across time slots' },
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'running totals over time steps' },
];

const CODE = `def unfinished_after_each_shift(tasks, shifts):
    remaining = list(tasks)
    answer = []
    for capacity in shifts:
        left = capacity
        for i in range(len(remaining)):
            if left == 0:
                break
            take = min(left, remaining[i])
            remaining[i] -= take
            left -= take
        answer.append(sum(1 for r in remaining if r > 0))
    return answer
`;

export const template = {
  category: 'Simulation',
  pattern: 'Consume work per shift',
  templateName: 'shift-consume',
  title: 'Count of unfinished tasks after each shift',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Capacity', text: 'Change how much work one shift can finish.' },
    { name: 'Order', text: 'Process tasks in a different order when the task specifies it.' },
    { name: 'Output', text: 'Report a different count after each shift.' },
  ],
  patterns: [
    { name: 'Carry over', text: 'Leftover capacity moves to the next task.' },
    { name: 'Count left', text: 'Count the tasks that still have work.' },
    { name: 'Simulate', text: 'Simulating each shift is simple when the input is small.' },
  ],
};
