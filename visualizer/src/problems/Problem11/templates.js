// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the two-pointer sweep: start at both ends, score the pair, then move the shorter wall inward.

const SIMILAR = [
  { number: 42, title: 'Trapping Rain Water', relation: 'similar_to', pattern: 'two pointers from both ends, always moving the side with the lower wall' },
  { number: 167, title: 'Two Sum II - Input Array Is Sorted', relation: 'similar_to', pattern: 'converging pointers on an ordered array, moving one end based on the current comparison' },
  { number: 15, title: '3Sum', relation: 'variation_of', pattern: 'fix one element, then run converging pointers over the rest of the sorted array' },
];

const CODE = `def max_area(height):
    left = 0
    right = len(height) - 1
    best = 0
    while left < right:
        area = (right - left) * min(height[left], height[right])
        best = max(best, area)
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return best
`;

export const template = {
  category: 'Two pointers',
  pattern: 'Converging pointers with a shorter-wall rule',
  templateName: 'converging-pointers-shorter-wall',
  title: 'Container with most water',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Score function', text: 'Replace the width times the shorter wall with any score that depends only on the pair; keep the same pointer movement.' },
    { name: 'Direction of search', text: 'If the target is a sum rather than a product, move the left pointer when the sum is too small and the right pointer when it is too large.' },
    { name: 'Equal walls', text: 'When both walls are equal, either pointer may move; moving the right pointer is what the template does, and the best answer is unchanged.' },
  ],
  patterns: [
    { name: 'Discard the limiting side', text: 'The shorter wall caps every pair that uses it, so after scoring that pair it can be dropped safely.' },
    { name: 'Start at the widest', text: 'Both ends give the largest width, so any later pair must trade width for height, and the sweep covers every candidate.' },
    { name: 'One pass', text: 'Each step moves one pointer inward, so the loop runs at most n minus one times.' },
  ],
};
