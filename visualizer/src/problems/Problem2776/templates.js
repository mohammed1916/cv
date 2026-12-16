// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a promise wrapper: the callback result becomes a promise that resolves or rejects.

const SIMILAR = [
  { number: 2727, title: 'Is Object Empty', relation: 'similar_to', pattern: 'wrap a value so callers see a uniform result' },
  { number: 2721, title: 'Execute Asynchronous Functions in Parallel', relation: 'similar_to', pattern: 'turn callback results into promise results' },
];

const CODE = `def promisify(fn):
    def wrapper(*args):
        try:
            return ("resolved", fn(*args))
        except Exception as error:
            return ("rejected", error)
    return wrapper
`;

export const template = {
  category: 'Concurrency',
  pattern: 'Wrap result as a promise',
  templateName: 'wrap-result-outcome',
  title: 'Convert callback based function to promise based function',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Callback style', text: 'Change the wrapper to accept a callback as its last argument.' },
    { name: 'Error value', text: 'Choose what the rejection carries when the call fails.' },
  ],
  patterns: [
    { name: 'Outcome pair', text: 'Every call returns either a resolved value or a rejection.' },
    { name: 'Forward arguments', text: 'The wrapper passes the original arguments through unchanged.' },
  ],
};
