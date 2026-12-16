// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a tree depth walk: follow the special link from each node and record the height reached.

const SIMILAR = [
  { number: 104, title: 'Maximum Depth of Binary Tree', relation: 'similar_to', pattern: 'height from the children of each node' },
  { number: 111, title: 'Minimum Depth of Binary Tree', relation: 'similar_to', pattern: 'walk down the tree and track one depth' },
];

const CODE = `def special_height(root):
    height = 0
    node = root
    while node is not None:
        height += 1
        node = node.special_child     # follow the special link instead of left or right
    return height
`;

export const template = {
  category: 'Tree',
  pattern: 'Depth by one path',
  templateName: 'tree-depth-walk',
  title: 'Height of special binary tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Link', text: 'Change which child link defines the special path.' },
    { name: 'Empty tree', text: 'Return zero for an empty root.' },
  ],
  patterns: [
    { name: 'Follow one path', text: 'The height is the number of nodes on the special path.' },
    { name: 'Iterate instead of recursing', text: 'A simple loop avoids deep recursion.' },
  ],
};
