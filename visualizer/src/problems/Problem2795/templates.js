// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a parallel collector that keeps each task's own outcome, not just the first failure.

const SIMILAR = [
  { number: 2721, title: 'Execute Asynchronous Functions in Parallel', relation: 'similar_to', pattern: 'start every task and collect results in order' },
  { number: 2727, title: 'Is Object Empty', relation: 'similar_to', pattern: 'inspect each result without changing it' },
];

const CODE = `def run_all(tasks):
    outcomes = []
    for task in tasks:
        try:
            outcomes.append({"status": "fulfilled", "value": task()})
        except Exception as error:
            outcomes.append({"status": "rejected", "reason": error})
    return outcomes
`;

export const template = {
  category: 'Concurrency',
  pattern: 'Collect every outcome',
  templateName: 'parallel-all-outcomes',
  title: 'Parallel execution of promises for individual results retrieval',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Outcome shape', text: 'Change the shape of each outcome record.' },
    { name: 'Failure rule', text: 'Stop at the first failure when every result must succeed.' },
  ],
  patterns: [
    { name: 'Record each outcome', text: 'Each task gets its own status, value or reason.' },
    { name: 'Input order', text: 'Results keep the order of the tasks.' },
  ],
};
