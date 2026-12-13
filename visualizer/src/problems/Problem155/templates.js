// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the paired-stack design: every stored value carries the minimum at or below it,
// so the current minimum is always the top of a companion stack.

const SIMILAR = [
  { number: 716, title: 'Max Stack', relation: 'variation_of', pattern: 'the same paired-stack idea, but the tracked extreme is the maximum and pop must also support removing it' },
  { number: 232, title: 'Implement Queue using Stacks', relation: 'similar_to', pattern: 'two stacks cooperate so each operation stays cheap, with one stack holding state the other cannot' },
  { number: 225, title: 'Implement Stack using Queues', relation: 'similar_to', pattern: 'a stack interface is built on top of a simpler container, and each operation is designed around its ordering rules' },
];

const CODE = `class MinStack:
    def __init__(self):
        self.stack = []
        self.min_stack = []

    def push(self, val):
        self.stack.append(val)
        min_val = min(val, self.min_stack[-1]) if self.min_stack else val
        self.min_stack.append(min_val)

    def pop(self):
        self.stack.pop()
        self.min_stack.pop()

    def top(self):
        return self.stack[-1]

    def get_min(self):
        return self.min_stack[-1]
`;

export const template = {
  category: 'Stack',
  pattern: 'Paired stacks with a running extreme',
  templateName: 'paired-stack-running-minimum',
  title: 'Min stack',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tracked extreme', text: 'Track the maximum instead of the minimum by swapping the comparison; the pairing logic stays the same.' },
    { name: 'Extra query', text: 'Add a query such as the median or the second smallest by keeping one more companion value per depth.' },
    { name: 'Capacity limit', text: 'When the stack has a fixed size, reject pushes at capacity and keep the companion stack within the same bound.' },
  ],
  patterns: [
    { name: 'Store with the answer', text: 'Each slot keeps the answer for the stack as it was at that depth, so removing an element restores the previous answer for free.' },
    { name: 'Pop keeps both in step', text: 'Every removal from the value stack has a matching removal from the companion stack, so their lengths never drift apart.' },
    { name: 'Constant-time queries', text: 'Reading the answer is a single look at the top of the companion stack, so no query scans the data.' },
  ],
};
