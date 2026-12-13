// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer method: start both ends, keep the highest wall seen on each side,
// and advance the side whose wall is lower, since that side alone decides the water level.

const SIMILAR = [
  { number: 407, title: 'Trapping Rain Water II', relation: 'variation_of', pattern: 'the same wall-and-water idea extended to a two-dimensional height map with a priority queue' },
  { number: 11, title: 'Container With Most Water', relation: 'similar_to', pattern: 'two pointers move inward and the shorter wall decides which pointer moves' },
  { number: 84, title: 'Largest Rectangle in Histogram', relation: 'similar_to', pattern: 'bar heights bound the area, and a monotonic stack finds each bar\'s span' },
];

const CODE = `def trap(height):
    left, right = 0, len(height) - 1
    left_max, right_max = height[left], height[right]
    water = 0
    while left < right:
        if left_max < right_max:
            left += 1
            left_max = max(left_max, height[left])
            water += left_max - height[left]
        else:
            right -= 1
            right_max = max(right_max, height[right])
            water += right_max - height[right]
    return water
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Converge from both ends toward the lower wall',
  templateName: 'two-pointer-running-max',
  title: 'Trapping rain water',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Boundary rule', text: 'Change how a bar is measured (cap, floor, or a per-bar limit) and only the water term inside the update step changes.' },
    { name: 'Dimension', text: 'Moving from a line of bars to a grid needs a priority queue of boundary cells instead of two pointers, with the same wall logic.' },
    { name: 'Return value', text: 'Return the per-bar water list instead of the total by storing each added amount at its index before summing.' },
  ],
  patterns: [
    { name: 'Lower wall decides', text: 'The side with the smaller running maximum fixes the water level for that bar, so only that pointer needs to move.' },
    { name: 'Running maximum', text: 'Each side keeps the tallest bar seen so far, which is the highest wall that can still hold water on that side.' },
    { name: 'Single pass', text: 'Each bar is visited once from one of the two ends, so the work is linear with constant extra memory.' },
  ],
};
