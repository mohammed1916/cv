// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a circular gap check: for each value, the time to reach its next equal value around the circle.

const SIMILAR = [
  { number: 164, title: 'Maximum Gap', relation: 'similar_to', pattern: 'the answer depends on the largest gap between neighbouring positions' },
  { number: 2202, title: 'Maximize the Topmost Element After K Moves', relation: 'similar_to', pattern: 'reason about how far a position spreads over a cycle' },
];

const CODE = `def minimumSeconds(nums):
    n = len(nums)
    positions = {}
    for i, x in enumerate(nums):
        positions.setdefault(x, []).append(i)
    best = n
    for idx in positions.values():
        gaps = []
        for a, b in zip(idx, idx[1:] + [idx[0] + n]):
            gaps.append(b - a - 1)        # empty cells between two equal values
        best = min(best, max(gaps) // 2)
    return best
`;

export const template = {
  category: 'Arrays',
  pattern: 'Largest gap per value',
  templateName: 'circular-gap-spread',
  title: 'Minimum seconds to equalize a circular array',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Spread rule', text: 'Change how far a value spreads each second.' },
    { name: 'Linear array', text: 'Drop the wrap-around gap when the array is not circular.' },
  ],
  patterns: [
    { name: 'Group by value', text: 'Each value is handled with its own positions.' },
    { name: 'Largest gap decides', text: 'The slowest stretch sets the time for that value.' },
  ],
};
