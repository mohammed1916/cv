// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: sorted values with binary search. The code is the folder's own Python reference.

const SIMILAR = [
  { number: 230, title: "Kth Smallest Element in a BST", relation: "similar_to", pattern: "in-order walk gives sorted values" },
  { number: 530, title: "Minimum Absolute Difference in BST", relation: "similar_to", pattern: "in-order neighbours" },
  { number: 901, title: "Online Stock Span", relation: "similar_to", pattern: "sorted search per query" },
];

const CODE = "import bisect\n\n\nclass TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\n\ndef build(arr):\n    if not arr or arr[0] is None:\n        return None\n    root = TreeNode(arr[0])\n    queue = [root]\n    cursor = 1\n    for current in queue:\n        if cursor < len(arr) and arr[cursor] is not None:\n            current.left = TreeNode(arr[cursor])\n            queue.append(current.left)\n        cursor += 1\n        if cursor < len(arr) and arr[cursor] is not None:\n            current.right = TreeNode(arr[cursor])\n            queue.append(current.right)\n        cursor += 1\n    return root\n\n\ndef closest_nodes_in_bst(root, queries):\n    values = []\n\n    def walk(current):\n        if current is None:\n            return\n        walk(current.left)\n        values.append(current.val)\n        walk(current.right)\n\n    walk(build(root))\n    answer = []\n    for q in queries:\n        i = bisect.bisect_right(values, q) - 1\n        j = bisect.bisect_left(values, q)\n        low = values[i] if i >= 0 else -1\n        high = values[j] if j < len(values) else -1\n        answer.append([low, high])\n    return answer\n";

export const template = {
  category: "Tree",
  pattern: "Sorted values with binary search",
  templateName: "sorted-values-bst",
  title: "Closest Nodes Queries in a Binary Search Tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Query value", text: "Each query asks for the closest value on each side." },
    { name: "Missing side", text: "A side with no value returns -1." },
    { name: "Sorted list", text: "In-order values form a sorted list." },
  ],
  patterns: [
    { name: "In-order list", text: "Turn the tree into a sorted list first." },
    { name: "Bisect per query", text: "Binary search finds the floor and ceiling." },
  ],
};
