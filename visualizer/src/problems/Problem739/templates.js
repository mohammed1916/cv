// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the monotonic stack of indices: keep indices whose answer is still unknown, and resolve them when a larger value arrives.

const SIMILAR = [
  { number: 496, title: 'Next Greater Element I', relation: 'similar_to', pattern: 'a stack resolves each element with the first larger value after it' },
  { number: 503, title: 'Next Greater Element II', relation: 'variation_of', pattern: 'the same stack, but the array is circular so it is scanned twice' },
  { number: 84, title: 'Largest Rectangle in Histogram', relation: 'similar_to', pattern: 'a monotonic stack finds the nearest smaller bars on each side' },
];

const CODE = `def daily_temperatures(temps):
    answer = [0] * len(temps)
    stack = []
    for i, t in enumerate(temps):
        while stack and temps[stack[-1]] < t:
            j = stack.pop()
            answer[j] = i - j
        stack.append(i)
    return answer
`;

export const template = {
  category: 'Stack',
  pattern: 'Monotonic stack of indices',
  templateName: 'monotonic-stack-indices',
  title: 'Daily temperatures',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Comparison rule', text: 'Flip the comparison (greater or smaller) to get the next smaller element instead; the stack keeps the opposite order.' },
    { name: 'Answer value', text: 'Store a distance, a value, or a count when an index is resolved; the stack mechanics stay the same and only the write changes.' },
    { name: 'Circular input', text: 'Scan the indices twice with modulo to handle wraparound, while pushing only during the first pass.' },
  ],
  patterns: [
    { name: 'Pending indices', text: 'The stack holds the indices still waiting for a later element, so no element is compared more than once against the answer.' },
    { name: 'Resolve on pop', text: 'An index is popped exactly when the current element answers its question, so the answer is written at that moment.' },
    { name: 'Order kept by the stack', text: 'Because the stack stays monotonic, its top is always the nearest unresolved index, which makes each check a single comparison.' },
  ],
};
