// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Keep the last k numbers and a count of matches; report when every one of them matches.

const CODE = `window = deque()
matches = 0
def consec(num):
    global matches
    window.append(num)
    if num == value: matches += 1
    if len(window) > k:
        old = window.popleft()
        if old == value: matches -= 1
    return len(window) == k and matches == k
`;

const SIMILAR = [
  { number: 933, title: 'Number of Recent Calls', relation: 'similar_to', pattern: 'queue holding only the recent items' },
  { number: 346, title: 'Moving Average from Data Stream', relation: 'similar_to', pattern: 'fixed-size window over a stream' },
];

export const template = {
  category: 'Design',
  pattern: 'Window of the last k values',
  templateName: 'stream-window-count',
  title: 'Find Consecutive Integers from a Data Stream',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Window size', text: 'Change k to change how many recent values count.' },
    { name: 'Value', text: 'Compare against the fixed target value.' },
    { name: 'Early answers', text: 'Before k values arrive the answer is false.' },
  ],
  patterns: [
    { name: 'Sliding window', text: 'Count only the last k values.' },
    { name: 'Add and remove', text: 'Each new value adds to the count; the oldest one leaves.' },
    { name: 'Constant time', text: 'Each call does a fixed amount of work.' },
  ],
};
