// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Track counts in a hash map and keep first-seen candidates in a queue that is trimmed lazily.

const SIMILAR = [
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count each letter, then take the first with count one' },
  { number: 933, title: 'Number of Recent Calls', relation: 'similar_to', pattern: 'a queue that drops old entries from the front' },
  { number: 706, title: 'Design HashMap', relation: 'similar_to', pattern: 'hash table with constant-time updates' },
];

const CODE = `def add(value):
    count[value] += 1
    if count[value] == 1:
        queue.append(value)

def first_unique():
    while queue and count[queue[0]] > 1:
        queue.popleft()
    return queue[0] if queue else -1
`;

export const template = {
  category: 'Design',
  pattern: 'Counts plus a queue',
  templateName: 'first-unique-queue',
  title: 'First Unique Number',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Query style', text: 'Each query may ask for the first unique value now, so drop stale queue fronts lazily.' },
    { name: 'Value range', text: 'Counts fit in a small dictionary; a fixed array works when values are bounded.' },
    { name: 'Empty answer', text: 'When nothing is unique, the answer is the sentinel -1.' },
  ],
  patterns: [
    { name: 'Lazy removal', text: 'A value that became repeated stays in the queue until it reaches the front, then it is dropped once.' },
    { name: 'Insertion order', text: 'The queue keeps first-seen order, so the front is always the earliest candidate.' },
    { name: 'Amortized cost', text: 'Each value enters and leaves the queue at most once.' },
  ],
};
