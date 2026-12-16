// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a cancellation flag: the task runs step by step and checks a shared flag before each step.

const SIMILAR = [
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a lookup decides when to stop' },
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def run_with_cancel(steps, cancel_at):
    done = []
    for i, step in enumerate(steps):
        if cancel_at is not None and i >= cancel_at:
            break                  # the cancel request stops the work before the next step
        done.append(step())
    return done
`;

export const template = {
  category: 'Functions',
  pattern: 'Cooperative cancellation',
  templateName: 'cancel-flag-between-steps',
  title: 'Design cancellable function',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cancel timing', text: 'Change when the flag is checked, such as before or after each step.' },
    { name: 'Partial results', text: 'Return what was finished so far or an empty result.' },
  ],
  patterns: [
    { name: 'Check between steps', text: 'Cancellation takes effect at the next safe point.' },
    { name: 'Keep finished work', text: 'Results already produced stay available after the stop.' },
  ],
};
