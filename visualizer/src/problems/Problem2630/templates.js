// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a memoized wrapper: cache results by argument so repeated calls return the stored value.

const SIMILAR = [
  { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'cache results so repeated calls are cheap' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'shares the same core scan or search' },
];

const CODE = `def memoize(fn):
    cache = {}
    def wrapper(*args):
        key = tuple(args)
        if key not in cache:
            cache[key] = fn(*args)     # call the original only on a cache miss
        return cache[key]
    return wrapper
`;

export const template = {
  category: 'Functions',
  pattern: 'Cache by arguments',
  templateName: 'memo-wrapper-cache',
  title: 'Memoize II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Argument keys', text: 'Change the key function when arguments need a custom equality.' },
    { name: 'Cache limit', text: 'Evict old entries when memory is limited.' },
  ],
  patterns: [
    { name: 'Miss then store', text: 'Call the function once per distinct argument list.' },
    { name: 'Wrap, do not change', text: 'The wrapper keeps the original function unchanged.' },
  ],
};
