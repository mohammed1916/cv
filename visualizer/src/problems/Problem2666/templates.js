// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a one-shot wrapper: the first call runs the function, later calls return undefined.

const SIMILAR = [
  { number: 2665, title: 'Counter II', relation: 'similar_to', pattern: 'wrap a function so its state persists between calls' },
  { number: 2623, title: 'Memoize', relation: 'similar_to', pattern: 'wrapper that changes behaviour on repeated calls' },
];

const CODE = `def once(fn):
    called = False
    def wrapper(*args):
        nonlocal called
        if called:
            return None
        called = True
        return fn(*args)
    return wrapper
`;

export const template = {
  category: 'Functions',
  pattern: 'One-shot wrapper',
  templateName: 'once-flag-wrapper',
  title: 'Allow one function call',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Repeat value', text: 'Return the first result on later calls instead of nothing.' },
    { name: 'Arguments', text: 'Pass the arguments through unchanged on the first call.' },
  ],
  patterns: [
    { name: 'Flag once', text: 'A flag records that the function already ran.' },
    { name: 'Keep the original', text: 'The wrapper forwards to the function without altering it.' },
  ],
};
