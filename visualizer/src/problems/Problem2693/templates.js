// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Add a callPolyfill method that stores the function on the object, runs it, then removes the temporary key.

const SIMILAR = [
  { number: 2703, title: 'Return Length of Arguments Passed', relation: 'similar_to', pattern: 'read arguments of a call' },
  { number: 2797, title: 'Partial Function with Placeholders', relation: 'similar_to', pattern: 'forward stored and later arguments to a function' },
  { number: 2634, title: 'Filter Elements from Array', relation: 'similar_to', pattern: 'higher-order function with a callback' },
];

const CODE = `Function.prototype.callPolyfill = function (context, ...args) {
  const key = Symbol('call')
  context[key] = this
  const result = context[key](...args)
  delete context[key]
  return result
}
`;

export const template = {
  category: 'JavaScript',
  pattern: 'Bind the given object as this',
  templateName: 'call-polyfill',
  title: 'Call Function with Custom Context',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Context object', text: 'The receiver is any object.' },
    { name: 'No context', text: 'Use an empty object when none is given.' },
    { name: 'Arguments', text: 'Remaining arguments pass through.' },
  ],
  patterns: [
    { name: 'Temporary property', text: 'A symbol key holds the function during the call.' },
    { name: 'Cleanup', text: 'The property is removed after the call.' },
    { name: 'Rest arguments', text: 'Spread passes the arguments along.' },
  ],
};
