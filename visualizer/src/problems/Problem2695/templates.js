// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a thin wrapper: store the items, then expose a sum and a length without copying the data.

const SIMILAR = [
  { number: 2690, title: 'Infinite Method Object', relation: 'similar_to', pattern: 'a wrapper decides what each operation does' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'a lookup over stored values' },
];

const CODE = `class ArrayWrapper:
    def __init__(self, items):
        self.items = items

    def valueOf(self):
        return sum(self.items)      # the wrapper converts to the total

    def __str__(self):
        return "[" + ", ".join(str(x) for x in self.items) + "]"
`;

export const template = {
  category: 'Objects',
  pattern: 'Wrapper with conversion',
  templateName: 'wrapper-conversion',
  title: 'Array wrapper',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Conversion', text: 'Change the value the wrapper converts to, such as a length or a maximum.' },
    { name: 'Text form', text: 'Change how the wrapper prints its items.' },
  ],
  patterns: [
    { name: 'Store then expose', text: 'Keep the items and derive each view on demand.' },
    { name: 'Conversion hook', text: 'One method controls how the object behaves as a single value.' },
  ],
};
