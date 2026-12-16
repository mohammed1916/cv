// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template adds each message's word count to its sender, then picks the largest total with the lexicographically largest name on ties.

const SIMILAR = [
  { number: 350, title: 'Intersection of Two Arrays II', relation: 'similar_to', pattern: 'count occurrences in a map, then combine' },
  { number: 1, title: 'Two Sum', relation: 'similar_to', pattern: 'hash map keyed by an item, updated in one pass' },
];

const CODE = `function largestWordCount(messages, senders) {
  const totals = new Map()
  for (let i = 0; i < messages.length; i++) {
    const words = messages[i].split(' ').length
    totals.set(senders[i], (totals.get(senders[i]) ?? 0) + words)
  }
  let best = null
  for (const [name, total] of totals) {
    if (best === null || total > best.total || (total === best.total && name > best.name)) best = { name, total }
  }
  return best.name
}`;

export const template = {
  category: 'Hash Table',
  pattern: 'Map totals with a tie-break',
  templateName: 'map-totals-tie-break',
  title: 'Sender with largest word count',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Tie rule', text: 'Ties go to the lexicographically largest name, so the comparison checks the name after the count.' },
    { name: 'Word count', text: 'Words are separated by single spaces, so split on a space gives the count.' },
    { name: 'Other totals', text: 'Replace the count with any per-message measure and keep the same map.' },
  ],
  patterns: [
    { name: 'Accumulate per key', text: 'Each message adds to one sender total in a single pass.' },
    { name: 'Best with tie-break', text: 'The best candidate is replaced on a larger total, or an equal total with a larger name.' },
    { name: 'Insertion order', text: 'The map is built in message order; the tie rule does not depend on it.' },
  ],
};
