// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template uses the parent pointers: lift the deeper node until both depths match, then move both up together.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'find the lowest node that has both targets below it' },
  { number: 1644, title: 'Lowest Common Ancestor of a Binary Tree II', relation: 'similar_to', pattern: 'ancestor search where a target may be missing' },
];

const CODE = `def lowest_common_ancestor(p, q):
    def depth(node):
        d = 0
        while node is not None:
            d += 1
            node = node.parent
        return d

    a, b = p, q
    da, db = depth(a), depth(b)
    while da > db:
        a = a.parent
        da -= 1
    while db > da:
        b = b.parent
        db -= 1
    while a is not b:
        a = a.parent
        b = b.parent
    return a
`;

export const template = {
  category: 'Trees',
  pattern: 'Parent pointers and depth alignment',
  templateName: 'parent-pointer-lca',
  title: 'Lowest common ancestor with parent pointers',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'No parent pointers', text: 'Use a recursive search that returns the found node from each child.' },
    { name: 'Several nodes', text: 'Count how many targets sit below each node and return the first node that has all of them.' },
    { name: 'Missing node', text: 'Return null when a target is not found in the tree.' },
  ],
  patterns: [
    { name: 'Align depths', text: 'Move the deeper node up first so both are the same distance from the root.' },
    { name: 'Climb together', text: 'Move both nodes one step until they meet.' },
    { name: 'Identity check', text: 'Compare node references, not values, when values can repeat.' },
  ],
};
