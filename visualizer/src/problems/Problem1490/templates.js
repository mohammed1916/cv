const SIMILAR = [
  { number: 138, title: "Copy List with Random Pointer", relation: "similar_to", pattern: "copy nodes first, then wire references through a map" },
  { number: 133, title: "Clone Graph", relation: "similar_to", pattern: "map each original node to its new copy before recursing" },
  { number: 226, title: "Invert Binary Tree", relation: "similar_to", pattern: "recursive rebuild that visits every child in order" },
];

const CODE = "def clone(node, seen=None):\n    if node is None:\n        return None\n    seen = {} if seen is None else seen\n    if id(node) in seen:\n        return seen[id(node)]\n    copy = NaryNode(node.val)\n    seen[id(node)] = copy\n    copy.children = [clone(c, seen) for c in node.children]\n    return copy\n";

export const template = {
  category: "Tree",
  pattern: "Recursive deep copy",
  templateName: "clone-children-recursive",
  title: "Clone an N-ary tree",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Child order", text: "Children are cloned in the stored order, so the shape matches." },
    { name: "Shared nodes", text: "A seen-map keeps one copy per original node." },
    { name: "Empty root", text: "A missing root returns nothing." },
  ],
  patterns: [
    { name: "Copy then recurse", text: "Create the node, then fill its children." },
    { name: "Identity map", text: "Map each original to its clone to keep references correct." },
    { name: "Independent copy", text: "The result shares no nodes with the input." },
  ],
};
