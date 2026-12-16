// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

const SIMILAR = [
  { number: 230, title: 'Kth Smallest Element in a BST', relation: 'similar_to', pattern: 'use stored subtree sizes to choose a side while looking for the k-th item' },
  { number: 440, title: 'K-th Smallest in Lexicographical Order', relation: 'similar_to', pattern: 'descend by counting how many items lie in each branch' },
];

const CODE = `def kth_character(root, k):
    node = root
    index = k
    while "text" not in node:
        if index <= node["left"]["len"]:
            node = node["left"]
        else:
            index -= node["left"]["len"]     # skip the whole left part
            node = node["right"]
    return node["text"][index - 1]
`;

export const template = {
  category: 'Trees',
  pattern: 'Descend by subtree lengths',
  templateName: 'length-guided-descent',
  title: 'Find the k-th character in a tree of joined text',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Index base', text: 'Shift the index by one if the position starts from zero.' },
    { name: 'Other aggregates', text: 'Replace the length with any stored size that can be compared against the index.' },
    { name: 'Leaf type', text: 'Change the leaf read if leaves hold something other than text.' },
  ],
  patterns: [
    { name: 'Length says which side', text: 'The left length decides whether the target is in the left or right part.' },
    { name: 'Subtract what is skipped', text: 'Moving right removes the left length from the index.' },
    { name: 'Walk to a leaf', text: 'The descent ends at the one leaf that holds the answer.' },
  ],
};
