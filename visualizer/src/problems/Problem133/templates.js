// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the copy-with-map traversal: a map from each original node to its copy, filled during a breadth-first walk.

const SIMILAR = [
  { number: 138, title: 'Copy List with Random Pointer', relation: 'variation_of', pattern: 'copy every node once through a map from original to copy, then wire the links' },
  { number: 1490, title: 'Clone N-ary Tree', relation: 'similar_to', pattern: 'a deep copy that creates each child copy once and attaches it to its parent copy' },
  { number: 200, title: 'Number of Islands', relation: 'similar_to', pattern: 'a graph walk that marks visited cells so each one is handled exactly once' },
];

const CODE = `from collections import deque


class Node:
    def __init__(self, val=0, neighbors=None):
        self.val = val
        self.neighbors = neighbors if neighbors is not None else []


def clone_graph(node):
    if node is None:
        return None
    copies = {node: Node(node.val)}
    queue = deque([node])
    while queue:
        curr = queue.popleft()
        for nbr in curr.neighbors:
            if nbr not in copies:
                copies[nbr] = Node(nbr.val)
                queue.append(nbr)
            copies[curr].neighbors.append(copies[nbr])
    return copies[node]
`;

export const template = {
  category: 'Graph',
  pattern: 'Graph copy with a map from original to copy',
  templateName: 'graph-copy-with-map',
  title: 'Clone graph',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Node payload', text: 'Extra fields on each node are copied along with the value; the map and the traversal stay the same.' },
    { name: 'Directed edges', text: 'Only the outgoing links are copied; the reverse links are not added, and the same map still prevents copying a node twice.' },
    { name: 'Traversal order', text: 'Depth-first and breadth-first both work, because the map, not the order, guarantees each node is copied once.' },
  ],
  patterns: [
    { name: 'Create on first sight', text: 'A node gets its copy the first time it is reached, so every later reference reuses that same copy.' },
    { name: 'Map keeps cycles finite', text: 'Because a node that is already mapped is never visited again, a cycle in the graph does not cause endless copying.' },
    { name: 'Link after copying', text: 'Copies are created first and their neighbour lists are filled from the map, so each link points at a finished copy.' },
  ],
};
