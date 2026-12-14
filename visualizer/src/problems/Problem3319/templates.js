// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Placeholder fields: similarProblems and commonChanges are empty until authored; patterns uses the meta description.
const CODE = "class TreeNode:\n    def __init__(self, val=0, left=None, right=None):\n        self.val = val\n        self.left = left\n        self.right = right\n\ndef build(arr):\n    if not arr or arr[0] is None:\n        return None\n    root = TreeNode(arr[0])\n    queue = [root]\n    cursor = 1\n    for current in queue:\n        if cursor < len(arr) and arr[cursor] is not None:\n            current.left = TreeNode(arr[cursor])\n            queue.append(current.left)\n        cursor += 1\n        if cursor < len(arr) and arr[cursor] is not None:\n            current.right = TreeNode(arr[cursor])\n            queue.append(current.right)\n        cursor += 1\n    return root\n\ndef kth_largest_perfect_subtree(tree, k):\n    root = build(tree)\n    sizes = []\n\n    def measure(current):\n        if current is None:\n            return None\n        left = measure(current.left)\n        right = measure(current.right)\n        if left is None and right is None:\n            height, size, perfect = 1, 1, True\n        else:\n            height = 1 + max(left[0] if left else 0, right[0] if right else 0)\n            size = 1 + (left[1] if left else 0) + (right[1] if right else 0)\n            perfect = left is not None and right is not None and left[2] and right[2] and left[0] == right[0]\n        if perfect:\n            sizes.append(size)\n        return height, size, perfect\n\n    measure(root)\n    sizes.sort(reverse=True)\n    return sizes[k - 1] if k <= len(sizes) else -1\n";

export const template = {
  category: "Graph",
  pattern: "Graph + Tree",
  templateName: "k-th-largest-perfect-subtree-size-in-binary-tree",
  title: "K-th Largest Perfect Subtree Size in Binary Tree",
  similarProblems: [],
  code: CODE,
  commonChanges: [],
  patterns: [{ name: 'Core idea', text: "Measure each subtree bottom-up, record the sizes of perfect subtrees, and read the k-th largest." }],
};
