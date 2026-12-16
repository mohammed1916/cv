// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template keeps transactions in order and, when the balance dips below zero, drops the most negative kept amount.

const SIMILAR = [
  { number: 630, title: 'Course Schedule III', relation: 'similar_to', pattern: 'greedy keep with a heap, dropping the worst kept item' },
  { number: 502, title: 'IPO', relation: 'similar_to', pattern: 'greedy choice with a heap of candidates' },
];

const CODE = `import heapq

def max_transactions(amounts):
    balance = 0
    kept_negatives = []                  # min-heap of the negative amounts kept
    count = 0
    for a in amounts:
        balance += a
        if a < 0:
            heapq.heappush(kept_negatives, a)
        count += 1
        if balance < 0:
            worst = heapq.heappop(kept_negatives)   # drop the most negative kept amount
            balance -= worst
            count -= 1
    return count
`;

export const template = {
  category: 'Greedy',
  pattern: 'Greedy keep with a heap of costs',
  templateName: 'greedy-drop-worst',
  title: 'Maximum transactions without negative balance',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Floor', text: 'Change the balance floor when a minimum balance is required.' },
    { name: 'Drop rule', text: 'Drop by a different key when the most costly item is not the most negative.' },
  ],
  patterns: [
    { name: 'Keep, then repair', text: 'Transactions are kept while they fit, and the costliest kept one is removed when the balance dips.' },
    { name: 'Heap of costs', text: 'A min-heap finds the most negative kept amount in logarithmic time.' },
  ],
};
