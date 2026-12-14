// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is an in-place sign mark: each value points to a position, and the sign there records whether that position was seen twice.

const SIMILAR = [
  { number: 268, title: "Missing Number", relation: 'similar_to', pattern: "use the index-value relationship to find what is absent" },
  { number: 41, title: "First Missing Positive", relation: 'variation_of', pattern: "place each value at its own index by swapping" },
  { number: 287, title: "Find the Duplicate Number", relation: 'similar_to', pattern: "use the values as pointers into the array" },
];

const CODE = `class Solution:
    def findDuplicates(self, nums: List[int]) -> List[int]:
        out = []
        for x in nums:
            i = abs(x) - 1
            if nums[i] < 0:
                out.append(abs(x))
            else:
                nums[i] = -nums[i]
        return out
`;

export const template = {
  category: "Array",
  pattern: "Use the array itself as a marker set",
  templateName: "sign-marking",
  title: "Find all duplicates in an array",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Missing values", text: "After marking, the positions that are still positive are the values that never appeared." },
    { name: "Values out of range", text: "Use a separate set when the values cannot be used as positions." },
    { name: "Count occurrences", text: "Add the count to the value at the position instead of only marking its sign." },
  ],
  patterns: [
    { name: "The array is the seen set", text: "Each value marks its own position, so no extra space is used." },
    { name: "Sign records a second visit", text: "A position already negative when reached means the value has appeared before." },
  ],
};
