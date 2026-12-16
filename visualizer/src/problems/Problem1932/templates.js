// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Each tree is attached under a leaf of another; the final root is the one value no tree points to.

const SIMILAR = [
  { number: 1367, title: "Linked List in Binary Tree", relation: "general_pattern", pattern: "match tree shape against a pattern" },
  { number: 98, title: "Validate Binary Search Tree", relation: "similar_to", pattern: "check the search order after combining" },
  { number: 669, title: "Trim a Binary Search Tree", relation: "general_pattern", pattern: "rebuild a search tree within bounds" },
];

const CODE = `def can_merge(trees):
    pool = {}
    child_values = set()
    for t in trees:
        pool[t["val"]] = t
        for child in (t["left"], t["right"]):
            if child:
                child_values.add(child["val"])
    roots = [v for v in pool if v not in child_values]
    if len(roots) != 1:
        return None
    return pool[roots[0]]
`;

export const template = {
  category: "Tree",
  pattern: "Attach trees at leaves with a value pool",
  templateName: "merge-bst-leaf-attach",
  title: "Merge small binary search trees into one",
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: "Root rule", text: "Change the root test when the statement fixes the root value." },
    { name: "Leaf slots", text: "Count free leaf slots when attachments must fit a size limit." },
    { name: "Validity", text: "Run a final search-order check after the merge." },
  ],
  patterns: [
    { name: "Pointer map", text: "A map from value to tree lets each leaf be swapped in place." },
    { name: "No value twice", text: "A value that appears as a child cannot be the root." },
    { name: "Single root", text: "The merge succeeds only when exactly one tree is not a child." },
  ],
};
