// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the merged-block count: sort the ranges, merge overlaps into blocks, and each block gives two choices.

const SIMILAR = [
  { number: 56, title: 'Merge Intervals', relation: 'variation_of', pattern: 'sort by start, then extend the current block when ranges touch' },
  { number: 435, title: 'Non-overlapping Intervals', relation: 'similar_to', pattern: 'sort intervals and count the ones that overlap the current block' },
];

const CODE = `def count_groupings(ranges):
    MOD = 1000000007
    groups = 0
    cur_end = None
    for s, e in sorted(ranges):
        if cur_end is None or s > cur_end:   # a new block starts
            groups += 1
            cur_end = e
        else:
            cur_end = max(cur_end, e)        # overlap extends the block
    return pow(2, groups, MOD)               # each block goes one of two ways
`;

export const template = {
  category: 'Intervals',
  pattern: 'Merge into blocks, then count choices',
  templateName: 'merge-blocks-power-two',
  title: 'Ways to put overlapping ranges into groups',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Touching ranges', text: 'Use s >= cur_end instead of s > cur_end when touching ranges must merge.' },
    { name: 'Choices per block', text: 'Change the base of the power when a block has a different number of choices.' },
    { name: 'Output', text: 'Return the block count itself when the question asks for groups, not ways.' },
  ],
  patterns: [
    { name: 'Sort by start', text: 'Sorted starts make each overlap a comparison with one running end.' },
    { name: 'Blocks are independent', text: 'Each merged block chooses its side without affecting the others.' },
    { name: 'Power of the count', text: 'Independent two-way choices multiply to a power of two.' },
  ],
};
