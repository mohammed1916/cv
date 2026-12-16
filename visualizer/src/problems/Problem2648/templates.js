// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a generator: yield each term from the previous two, with no need to store the whole sequence.

const SIMILAR = [
  { number: 509, title: 'Fibonacci Number', relation: 'similar_to', pattern: 'each term is the sum of the two before it' },
  { number: 1137, title: 'N-th Tokenizer', relation: 'similar_to', pattern: 'build a sequence from the last few terms' },
];

const CODE = `def fibonacci(count):
    a, b = 0, 1
    for _ in range(count):
        yield a                # emit the current term lazily
        a, b = b, a + b
`;

export const template = {
  category: 'Generators',
  pattern: 'Lazy sequence',
  templateName: 'two-term-generator',
  title: 'Generate Fibonacci sequence',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Starting terms', text: 'Change the first two values to start a different sequence.' },
    { name: 'Stop rule', text: 'Stop on a condition, such as a bound, instead of a count.' },
  ],
  patterns: [
    { name: 'Keep two values', text: 'Only the last two terms are needed to make the next one.' },
    { name: 'Yield lazily', text: 'Produce terms on demand so long sequences use little memory.' },
  ],
};
