// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Search outward from node zero, never entering a restricted node, and count the nodes reached.

const SIMILAR = [
  { number: 547, title: 'Number of Provinces', relation: 'similar_to', pattern: 'walk connected nodes' },
  { number: 841, title: 'Keys and Rooms', relation: 'similar_to', pattern: 'reachability from one start' },
  { number: 1319, title: 'Number of Operations to Make Network Connected', relation: 'similar_to', pattern: 'component counting' },
];

const CODE = `blocked = set(restricted)
seen = {0}
queue = deque([0])
while queue:
    node = queue.popleft()
    for nxt in adj[node]:
        if nxt not in seen and nxt not in blocked:
            seen.add(nxt)
            queue.append(nxt)
return len(seen)
`;

export const template = {
  category: 'General',
  pattern: 'Breadth-first search that skips blocked nodes',
  templateName: 'restricted-bfs',
  title: 'Reachable Nodes With Restrictions',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Blocked nodes', text: 'Restricted nodes are never entered.' },
    { name: 'Start node', text: 'Node zero is in the answer when it is not blocked.' },
    { name: 'Tree shape', text: 'A tree has one path between nodes, so a block cuts the subtree.' },
  ],
  patterns: [
    { name: 'Search from the root', text: 'Reach every node that is not cut off.' },
    { name: 'Blocked check', text: 'Test before adding to the queue.' },
    { name: 'Visited set', text: 'A visited set stops repeat visits.' },
  ],
};
