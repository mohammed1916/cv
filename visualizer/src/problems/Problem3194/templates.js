// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 881, title: "Boats to Save People", relation: "similar_to", pattern: "sort then pair the smallest with the largest" },
  { number: 1877, title: "Minimize Maximum Pair Sum in Array", relation: "similar_to", pattern: "pair the smallest with the largest after sorting" },
];

const CODE = `def minimum_average(nums):
    values = sorted(nums)
    averages = []
    i, j = 0, len(values) - 1
    while i < j:
        averages.append((values[i] + values[j]) / 2)   # pair the smallest with the largest
        i += 1
        j -= 1
    return min(averages)
`;

export const template = {
  category: 'Two Pointers',
  pattern: 'Pair ends of a sorted list',
  templateName: 'sorted-end-pairs',
  title: 'Minimum average of smallest and largest elements',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Aggregate", text: "Return the largest average, or the sum, instead of the smallest average." },
    { name: "Odd length", text: "Decide what happens to a middle element if the length is odd." },
    { name: "Pair rule", text: "Pair the smallest two instead of smallest with largest for a different goal." },
  ],
  patterns: [
    { name: "Sorted ends", text: "After sorting, the smallest and largest remaining items are the two ends." },
    { name: "Two pointers", text: "Move both pointers inward until they meet." },
  ],
};
