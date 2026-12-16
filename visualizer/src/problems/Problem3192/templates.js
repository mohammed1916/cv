// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 1529, title: "Minimum Suffix Flips", relation: "similar_to", pattern: "each flip changes a whole suffix, so count the changes" },
  { number: 995, title: "Minimum Number of K Consecutive Bit Flips", relation: "similar_to", pattern: "greedy left-to-right flips with a flip state" },
  { number: 3191, title: "Minimum Operations to Make Binary Array Elements Equal to One I", relation: "similar_to", pattern: "same idea with a fixed-width flip" },
];

const CODE = `def min_operations(nums):
    flips = 0
    for v in nums:
        # after an odd number of suffix flips every value reads inverted
        if (v ^ (flips & 1)) == 0:
            flips += 1
    return flips
`;

export const template = {
  category: 'Greedy',
  pattern: 'Left-to-right flips',
  templateName: 'greedy-flip-sweep',
  title: 'Minimum operations to make binary array elements equal to one II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Flip width", text: "Change from a suffix flip to a window of k, which needs a queue that drops old flips." },
    { name: "Target", text: "Aim for zero instead of one by comparing against the other value." },
    { name: "Equivalent count", text: "The answer equals the number of places where the value differs from the previous one, counting a leading zero." },
  ],
  patterns: [
    { name: "Greedy from the left", text: "The first wrong position must be flipped now, since only later flips could touch it otherwise." },
    { name: "Parity state", text: "Only whether the number of flips so far is odd matters." },
  ],
};
