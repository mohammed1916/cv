// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the greedy skeleton method: the most frequent task sets the number of blocks,
// and the tasks that tie for that frequency occupy the final row.

const SIMILAR = [
  { number: 358, title: 'Rearrange String k Distance Apart', relation: 'variation_of', pattern: 'the same frequency-first idea, but equal letters must be spaced at least k apart' },
  { number: 767, title: 'Reorganize String', relation: 'similar_to', pattern: 'place the most frequent letter first so no two equal letters are adjacent' },
  { number: 1054, title: 'Distant Barcodes', relation: 'similar_to', pattern: 'fill slots in frequency order so the most common value is spread out' },
];

const CODE = `from collections import Counter

def least_interval(tasks, n):
    freq = Counter(tasks)
    max_freq = max(freq.values())
    max_count = sum(1 for f in freq.values() if f == max_freq)
    slots = (max_freq - 1) * (n + 1) + max_count
    return max(len(tasks), slots)
`;

export const template = {
  category: 'Greedy',
  pattern: 'Most frequent task sets the skeleton',
  templateName: 'frequency-skeleton',
  title: 'Task scheduler',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Cooldown rule', text: 'Change the gap length n and keep the same skeleton; the block size is always the cooldown plus one.' },
    { name: 'Ties', text: 'When several tasks share the top frequency, each one adds a slot to the final row, so the tie count is the only extra term.' },
    { name: 'Return the order', text: 'To return a schedule instead of a length, fill the skeleton slots first and then place the remaining tasks in the idle gaps.' },
  ],
  patterns: [
    { name: 'Frequency drives the bound', text: 'The most common item forces the longest chain of gaps, so its count alone sets the minimum shape of the answer.' },
    { name: 'Count ties at the top', text: 'Every letter that reaches the maximum count needs its own slot in the last block, so ties are added once each.' },
    { name: 'Take the larger bound', text: 'If there are more tasks than the skeleton can hold, no idle slots are needed and the answer is the task count.' },
  ],
};
