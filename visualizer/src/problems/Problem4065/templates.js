// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the count-then-keep pass: count each value, then keep the values that appear once.

const SIMILAR = [
  { number: 1748, title: 'Sum of Unique Elements', relation: 'similar_to', pattern: 'count values, then keep the unique ones' },
  { number: 26, title: 'Remove Duplicates from Sorted Array', relation: 'similar_to', pattern: 'keep one value per group' },
];

const CODE = `from collections import Counter

def rearrange_by_removing(nums):
    counts = Counter(nums)
    answer = []
    for x in nums:
        if counts[x] == 1:
            answer.append(x)
    return answer
`;

export const template = {
  category: 'Hashing',
  pattern: 'Count then filter',
  templateName: 'count-filter-keep',
  title: 'Rearrange array by removing distinct values',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Keep rule', text: 'Keep values that appear a different number of times.' },
    { name: 'Order', text: 'Sort the kept values when the task asks for a sorted result.' },
    { name: 'Removal', text: 'Remove all copies instead of one when the task says so.' },
  ],
  patterns: [
    { name: 'Count first', text: 'Know the multiplicity of each value before filtering.' },
    { name: 'Keep order', text: 'Scan the input again to keep the original order.' },
    { name: 'Single pass', text: 'Two passes over the array are enough.' },
  ],
};
