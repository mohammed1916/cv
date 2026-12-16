// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: merge scan for common value. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 349, title: "Intersection of Two Arrays", relation: "similar_to", pattern: "common values by a two-pointer scan" },
  { number: 350, title: "Intersection of Two Arrays II", relation: "variation_of", pattern: "pointer scan counting repeats" },
  { number: 1213, title: "Intersection of Three Sorted Arrays", relation: "similar_to", pattern: "pointer scan on several sorted lists" },
];

const CODE = "def minimum_common_value(nums1, nums2):\n    i = 0\n    j = 0\n    while i < len(nums1) and j < len(nums2):\n        if nums1[i] == nums2[j]:\n            return nums1[i]\n        if nums1[i] < nums2[j]:\n            i += 1\n        else:\n            j += 1\n    return -1\n";

export const template = {
  category: "Two Pointers",
  pattern: "Merge scan for common value",
  templateName: "merge-scan-common",
  title: "Minimum Common Value",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Sorted input", text: "Both lists are sorted, so the scan moves forward." },
    { name: "Smaller pointer", text: "Advance the pointer with the smaller value." },
    { name: "No match", text: "Return -1 when the scan ends with no match." },
  ],
  patterns: [
    { name: "Two pointers", text: "Advance the smaller value's pointer." },
    { name: "First common value", text: "The first match in order is the answer." },
  ],
};
