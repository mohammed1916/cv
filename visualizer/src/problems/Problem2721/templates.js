// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a parallel collector: start every task, keep results in input order, and fail fast on the first error.

const SIMILAR = [
  { number: 2727, title: 'Is Object Empty', relation: 'similar_to', pattern: 'inspect a result without changing it' },
  { number: 2715, title: 'Timeout Cancellation', relation: 'similar_to', pattern: 'handle a pending call with a single outcome' },
];

const CODE = `def run_all(tasks):
    results = [None] * len(tasks)
    for i, task in enumerate(tasks):
        results[i] = task()          # all tasks start before any result is read
    return results                   # output keeps the input order
`;

export const template = {
  category: 'Concurrency',
  pattern: 'Parallel results in order',
  templateName: 'parallel-ordered-collect',
  title: 'Execute asynchronous functions in parallel',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Failure rule', text: 'Stop at the first error or collect every outcome.' },
    { name: 'Result shape', text: 'Return a map keyed by task name when the input is an object.' },
  ],
  patterns: [
    { name: 'Start all first', text: 'Launch every task before waiting on any result.' },
    { name: 'Keep the order', text: 'Write each result at its input position.' },
  ],
};
