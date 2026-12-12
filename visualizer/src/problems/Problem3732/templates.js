// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the sorted-extremes method: replace one value with each bound, then compare the two candidate triples.

const SIMILAR = [
  { number: 628, title: 'Maximum Product of Three Numbers', relation: 'variation_of', pattern: 'sort, then compare the two smallest with the largest' },
  { number: 1464, title: 'Maximum Product of Two Elements in an Array', relation: 'similar_to', pattern: 'two largest values, with negative pairs handled by the two smallest' },
  { number: 152, title: 'Maximum Product Subarray', relation: 'similar_to', pattern: 'track the largest and smallest product, since a negative flips the sign' },
];

const CODE = `def max_product_after_one_replacement(nums):
    LIMIT = 100000
    best = float("-inf")
    for i in range(len(nums)):          # the value that is replaced
        for x in (-LIMIT, LIMIT):       # only the two bounds can be best
            copy = nums[:i] + [x] + nums[i + 1:]
            s = sorted(copy)
            best = max(best, s[0] * s[1] * s[-1], s[-3] * s[-2] * s[-1])
    return best
`;

export const template = {
  category: 'Sorting',
  pattern: 'Extremes after a sort',
  templateName: 'sorted-extremes-bounds',
  title: 'Maximum product of three after one replacement',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Number of picks', text: 'Two picks use the two largest or two smallest values; three picks use the three largest or the two smallest with the largest.' },
    { name: 'Replacement rule', text: 'If a value may change, test its allowed bounds, because the product is a straight line in that value.' },
    { name: 'Zero and sign', text: 'No special case: a zero product loses to a positive and beats a negative, so the comparison handles it.' },
  ],
  patterns: [
    { name: 'Sort once per candidate', text: 'The sorted ends hold every candidate for the best triple, so one sort per candidate array is enough.' },
    { name: 'Two candidate triples', text: 'Compare the three largest with the two smallest plus the largest. Nothing else can win.' },
    { name: 'Distinct positions', text: 'Duplicates are separate positions, so a sorted index picks a valid triple even when values repeat.' },
  ],
};
