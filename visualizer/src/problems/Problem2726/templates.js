// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a fluent chain: each method returns the object so the next call can follow.

const SIMILAR = [
  { number: 2665, title: 'Counter II', relation: 'similar_to', pattern: 'methods update state and return the object' },
  { number: 1472, title: 'Design Browser History', relation: 'similar_to', pattern: 'a stateful object updated one method at a time' },
];

const CODE = `class Calculator:
    def __init__(self, value):
        self.value = value

    def add(self, x):
        self.value += x
        return self               # returning self enables chaining

    def multiply(self, x):
        self.value *= x
        return self

    def getValue(self):
        return self.value
`;

export const template = {
  category: 'Design',
  pattern: 'Chainable methods',
  templateName: 'fluent-self-return',
  title: 'Calculator with method chaining',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Operations', text: 'Add one method per operation, each returning self.' },
    { name: 'Division', text: 'Guard division by zero before updating the value.' },
  ],
  patterns: [
    { name: 'Return self', text: 'Every step returns the same object so calls can be chained.' },
    { name: 'Read at the end', text: 'Only the final getter reports the value.' },
  ],
};
