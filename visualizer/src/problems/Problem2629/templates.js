// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// No close LeetCode match exists for function chaining, so these are two general patterns.

const CODE = `OPS = {"inc": lambda v: v + 1, "dbl": lambda v: v * 2, "sq": lambda v: v * v}

def compose_and_apply(fns, x):
    value = x
    for name in reversed(fns):       # the last listed function is applied first
        value = OPS[name](value)
    return value
`;

const SIMILAR = [
  { number: 2635, title: 'Apply Transform Over Each Element in Array', relation: 'general_pattern', pattern: 'apply a function across a list' },
  { number: 2634, title: 'Filter Elements from Array', relation: 'general_pattern', pattern: 'higher-order function over an array' },
];

export const template = {
  category: 'Functions',
  pattern: 'Compose a list of steps in reverse',
  templateName: 'reverse-fold-of-steps',
  title: 'Apply a chain of named functions to a value',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Order', text: 'Reverse the loop when the list is read as the first step first.' },
    { name: 'Empty list', text: 'An empty chain returns the input unchanged.' },
    { name: 'New operation', text: 'Add a name to the lookup and nothing else changes.' },
  ],
  patterns: [
    { name: 'Fold in order', text: 'A fold carries one value through every step.' },
    { name: 'Named steps', text: 'A lookup table keeps the step names and their meaning in one place.' },
    { name: 'Identity for empty', text: 'No steps leaves the value as it was.' },
  ],
};
