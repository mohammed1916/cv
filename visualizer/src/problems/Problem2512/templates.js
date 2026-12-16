// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Score each report from its feedback words, then keep the k best students with a bounded min heap.

const SIMILAR = [
  { number: 215, title: 'Kth Largest Element in an Array', relation: 'similar_to', pattern: 'keep a bounded heap of the best values' },
  { number: 347, title: 'Top K Frequent Elements', relation: 'similar_to', pattern: 'hash counts with a heap' },
  { number: 692, title: 'Top K Frequent Words', relation: 'similar_to', pattern: 'sort by score with a tie rule' },
];

const CODE = `pos, neg = set(positive), set(negative)
score = {sid: sum(3 if w in pos else -1 if w in neg else 0 for w in text.split())
         for sid, text in zip(ids, reports)}
heap = []                                  # min heap that holds the k best
for sid in ids:
    heappush(heap, (score[sid], -sid))
    if len(heap) > k:
        heappop(heap)
return sorted(heap, reverse=True)
`;

export const template = {
  category: 'Heap',
  pattern: 'Score reports, keep the top k in a heap',
  templateName: 'score-then-bounded-heap',
  title: 'Reward Top K Students',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Scoring rule', text: 'Change the points for positive and negative words.' },
    { name: 'Tie rule', text: 'Equal scores break by student id.' },
    { name: 'Small k', text: 'A heap of size k keeps the work small.' },
  ],
  patterns: [
    { name: 'Bounded heap', text: 'Keep only the k best entries.' },
    { name: 'Score first', text: 'Compute each score once.' },
    { name: 'Final order', text: 'Sort the kept students by score and id.' },
  ],
};
