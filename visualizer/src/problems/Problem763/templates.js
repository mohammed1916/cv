// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the single-pass last-occurrence method: record where each symbol last appears, extend the current block to that reach, and cut when the scan index meets the reach.

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'similar_to', pattern: 'sweep ranges in order and extend the current group while the next range reaches it' },
  { number: 1081, title: 'Smallest Subsequence of Distinct Characters', relation: 'similar_to', pattern: 'record each letter\'s last position and use it to decide when a choice is safe to close' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'track where the current segment ends and count or cut whenever a new element crosses that boundary' },
];

const CODE = `def partition_labels(s):
    last = {c: i for i, c in enumerate(s)}
    sizes = []
    start = end = 0
    for i, c in enumerate(s):
        end = max(end, last[c])
        if i == end:
            sizes.append(end - start + 1)
            start = i + 1
    return sizes
`;

export const template = {
  category: 'Greedy',
  pattern: 'Last occurrence reach and cut',
  templateName: 'last-occurrence-reach',
  title: 'Partition labels',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Element type', text: 'Use the same last-position map for any sequence of symbols; only the key type changes, and the reach logic stays identical.' },
    { name: 'Output form', text: 'Return the sizes, the cut positions, or the segments themselves; the same cut test supplies all three without extra passes.' },
    { name: 'Interval input', text: 'When the input is ranges rather than letters, sort by start first and track the maximum end; the cut happens when the next start passes that maximum.' },
  ],
  patterns: [
    { name: 'Reach from last occurrence', text: 'A block cannot end before the final copy of every symbol inside it, so the reach is the running maximum of last positions.' },
    { name: 'Cut when reach equals index', text: 'When the scan index meets the reach, no later symbol belongs to the block, so the block can be closed at that point.' },
    { name: 'One pass with a precomputed map', text: 'A single pre-pass records last positions, and the main pass runs in linear time with constant extra state per step.' },
  ],
};
