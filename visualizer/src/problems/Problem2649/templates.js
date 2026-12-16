// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: recursive generator walk. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 2625, title: "Flatten Deeply Nested Array", relation: "similar_to", pattern: "recursion over nested lists" },
  { number: 2631, title: "Group By", relation: "similar_to", pattern: "a walk that builds a result" },
];

const CODE = "def nested_array_values(arr):\n    output = []\n\n    def emit(item):\n        if isinstance(item, list):\n            for entry in item:\n                emit(entry)\n        else:\n            output.append(item)\n\n    emit(arr)\n    return output\n";

export const template = {
  category: "Functions",
  pattern: "Recursive generator walk",
  templateName: "recursive-generator-walk",
  title: "Nested Array Generator",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Nested item", text: "A nested array is yielded element by element." },
    { name: "Depth", text: "Each level of nesting is walked in order." },
    { name: "Empty", text: "An empty list yields nothing." },
  ],
  patterns: [
    { name: "Yield in order", text: "Elements come out in the order they appear." },
    { name: "Recurse on arrays", text: "Each array is walked with the same rule." },
  ],
};
