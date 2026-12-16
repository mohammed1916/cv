// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Layered corner pyramid.
const CODE = "def minimum_floor_boxes(n):\n    m = 0\n    while (m + 1) * (m + 2) * (m + 3) // 6 <= n:\n        m += 1\n    remaining = n - m * (m + 1) * (m + 2) // 6\n    floor = m * (m + 1) // 2\n    extra = 0\n    while remaining > 0:\n        extra += 1\n        remaining -= extra\n    return floor + extra\n";

export const template = {
  category: 'Math',
  pattern: 'Layered corner pyramid',
  templateName: 'building-boxes',
  title: 'Building Boxes',
  similarProblems: [
    { number: 441, title: 'Arranging Coins', relation: 'similar_to', pattern: 'triangular numbers fill rows one at a time' },
    { number: 69, title: 'Sqrt(x)', relation: 'general_pattern', pattern: 'integer search on a growing function' },
  ],
  code: CODE,
  commonChanges: [
    { name: 'Binary search', text: 'Binary search the number of full layers instead of a loop.' },
    { name: 'Different shape', text: 'Another shape changes the sum for each layer.' },
    { name: 'Floor count', text: 'Return the number of floor boxes, not the total boxes.' },
  ],
  patterns: [
    { name: 'Full pyramids', text: 'The largest complete corner pyramid has a tetrahedral number of boxes.' },
    { name: 'Leftover boxes', text: 'Add leftovers along the floor in increasing steps.' },
    { name: 'Floor boxes only', text: 'The answer counts boxes on the floor, not all boxes.' },
  ],
};
