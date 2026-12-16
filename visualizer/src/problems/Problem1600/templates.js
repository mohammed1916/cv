// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the ordered tree walk: keep children in birth order and skip the dead when reading the line of succession.

const SIMILAR = [
  { number: 589, title: 'N-ary Tree Preorder Traversal', relation: 'similar_to', pattern: 'preorder walk of a tree stored as children lists' },
  { number: 144, title: 'Binary Tree Preorder Traversal', relation: 'similar_to', pattern: 'parent first, then children in order' },
];

const CODE = `def successor_order(operations):
    children = {"king": []}
    alive = {"king": True}
    answers = []
    def walk(name, out):              # preorder: a living person, then their children
        if alive[name]:
            out.append(name)
        for child in children[name]:
            walk(child, out)
    for op in operations:
        if op[0] == "birth":
            children[op[1]].append(op[2])
            children[op[2]] = []
            alive[op[2]] = True
        elif op[0] == "death":
            alive[op[1]] = False
        else:
            order = []
            walk("king", order)
            answers.append(order)
    return answers
`;

export const template = {
  category: 'Trees',
  pattern: 'Ordered preorder with removed nodes',
  templateName: 'preorder-with-deaths',
  title: 'Line of succession as people are born and die',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Output of queries', text: 'Return the order after each query or only the last one, depending on what is asked.' },
    { name: 'Removal rule', text: 'Skip a node without removing its subtree when the rule only hides the node.' },
    { name: 'Insertion order', text: 'Children keep their birth order, so the list append order is the answer order.' },
  ],
  patterns: [
    { name: 'Preorder is the succession', text: 'Parent first, then each child in order, is exactly the required sequence.' },
    { name: 'Mark, do not delete', text: 'A death only flips a flag, so the tree shape stays intact for later births.' },
    { name: 'Recompute per query', text: 'Each order request walks the tree again, which is fine within the limits.' },
  ],
};
