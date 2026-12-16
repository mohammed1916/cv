// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a removal count: remove each duplicate group in blocks of three, until the rest are distinct.

export const template = {
  category: 'Hashing',
  pattern: 'Count until all values are distinct',
  templateName: 'distinct-block-removal',
  title: 'Minimum operations to make elements in array distinct',
  similarProblems: [
    { number: 26, title: 'Remove Duplicates from Sorted Array', relation: 'similar_to', pattern: 'count and drop repeated values' },
    { number: 217, title: 'Contains Duplicate', relation: 'similar_to', pattern: 'a set reveals repeats' },
  ],
  code: `def min_operations(nums):
    # remove the first block of three from the front until no value repeats
    start = 0
    while len(set(nums[start:])) != len(nums) - start:
        start += 3
    return start // 3
`,
  commonChanges: [
    { name: 'Block size', text: 'Change the block size removed per operation.' },
  ],
  patterns: [
    { name: 'Distinct suffix', text: 'Find the first start where the rest of the array is distinct.' },
  ],
};
