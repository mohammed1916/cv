// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template climbs from both nodes toward their common ancestor and counts the edges walked; the cycle length is that count plus one.

const SIMILAR = [
  { number: 236, title: 'Lowest Common Ancestor of a Binary Tree', relation: 'similar_to', pattern: 'climb parents until the paths meet' },
  { number: 1650, title: 'Lowest Common Ancestor of a Binary Tree III', relation: 'similar_to', pattern: 'climb from both nodes using parent links' },
];

const CODE = `function cycleLengthQueries(n, queries) {
  return queries.map(([a, b]) => {
    let x = a
    let y = b
    let length = 1
    while (x !== y) {
      if (x > y) { x = Math.floor(x / 2) } else { y = Math.floor(y / 2) }
      length++
    }
    return length
  })
}`;

export const template = {
  category: 'Tree',
  pattern: 'Climb to the lowest common ancestor',
  templateName: 'climb-lca-cycle',
  title: 'Cycle length queries in a tree',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Edge added', text: 'The new edge closes a cycle whose length is the path length plus one.' },
    { name: 'Same node', text: 'When a equals b, the cycle is the single added edge, so the length is one.' },
    { name: 'Tree shape', text: 'Nodes are numbered as a complete binary tree, so the parent is half the number.' },
  ],
  patterns: [
    { name: 'Parent by halving', text: 'In this numbering the parent of node v is floor of v divided by two.' },
    { name: 'Move the larger', text: 'Always lift the larger label, which moves toward the common ancestor.' },
    { name: 'Count the steps', text: 'The number of steps until the labels match gives the path length.' },
  ],
};
