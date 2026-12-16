// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a set of moves: each relocation moves every marble from one position to another, and the final set is sorted.

const SIMILAR = [
  { number: 2332, title: 'The Latest Time to Catch a Bus', relation: 'similar_to', pattern: 'track occupied positions as events happen' },
  { number: 2, title: 'Add Two Numbers', relation: 'similar_to', pattern: 'process paired operations in order' },
];

const CODE = `def relocate_marbles(nums, moveFrom, moveTo):
    occupied = set(nums)
    for src, dst in zip(moveFrom, moveTo):
        if src in occupied:
            occupied.remove(src)     # every marble at src moves together
            occupied.add(dst)
    return sorted(occupied)
`;

export const template = {
  category: 'Sets',
  pattern: 'Track occupied positions',
  templateName: 'set-move-sorted',
  title: 'Relocate marbles',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Counts', text: 'Track counts per position when several marbles can share a spot.' },
    { name: 'Output', text: 'Return the occupied positions in sorted order.' },
  ],
  patterns: [
    { name: 'Set of positions', text: 'Only which spots are occupied matters, not how many marbles sit there.' },
    { name: 'Apply moves in order', text: 'Each move changes the state for later moves.' },
  ],
};
