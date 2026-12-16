// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Sort letter counts from largest to smallest and assign them to the cheapest slots in order.

const SIMILAR = [
  { number: 387, title: 'First Unique Character in a String', relation: 'similar_to', pattern: 'count each letter first' },
  { number: 1636, title: 'Sort Array by Increasing Frequency', relation: 'similar_to', pattern: 'sort by counts' },
  { number: 451, title: 'Sort Characters By Frequency', relation: 'similar_to', pattern: 'frequency then order' },
];

const CODE = `counts = sorted(Counter(word).values(), reverse=True)
total = 0
for slot, count in enumerate(counts):
    total += count * (slot // 9 + 1)      # nine keys, cost grows every nine slots
return total
`;

export const template = {
  category: 'Hash Table',
  pattern: 'Frequent letters get cheap slots',
  templateName: 'frequency-slot-greedy',
  title: 'Minimum Number of Keypresses',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Key count', text: 'Change the number of keys to change the cost per slot.' },
    { name: 'Letter limit', text: 'Slots run out only past 26 letters for this rule.' },
    { name: 'Ties', text: 'Equal counts can take any adjacent slots.' },
  ],
  patterns: [
    { name: 'Greedy by frequency', text: 'Put the largest counts in the earliest slots.' },
    { name: 'Slot cost', text: 'Each block of nine slots costs one more press.' },
    { name: 'Exchange argument', text: 'Swapping a larger count later never helps.' },
  ],
};
