// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a memoized wrapper: cache results by argument so repeated calls return the stored value.

const CODE = `def memoize(fn):
    cache = {}
    def wrapper(*args):
        key = tuple(args)
        if key not in cache:
            cache[key] = fn(*args)     # call the original only on a cache miss
        return cache[key]
    return wrapper
`;

const SIMILAR = [
  { number: 2623, title: 'Memoize', relation: 'variation_of', pattern: 'cache results by argument list' },
  { number: 146, title: 'LRU Cache', relation: 'general_pattern', pattern: 'store results to skip repeat work' },
];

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
