// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Kahn's topological sort: repeatedly take a node whose prerequisites are all done, and report failure if some nodes never become ready.

const SIMILAR = [
  { number: 207, title: 'Course Schedule', relation: 'variation_of', pattern: 'same prerequisite graph, but only asks whether every course can be taken' },
  { number: 802, title: 'Find Eventual Safe States', relation: 'similar_to', pattern: 'peel off nodes with no outgoing dependency using reverse-edge counts' },
  { number: 310, title: 'Minimum Height Trees', relation: 'similar_to', pattern: 'repeatedly remove leaves, the same layered queue idea applied to a tree' },
];

const CODE = `from collections import deque

def find_order(num_courses, prerequisites):
    adj = [[] for _ in range(num_courses)]
    indegree = [0] * num_courses
    for course, pre in prerequisites:
        adj[pre].append(course)
        indegree[course] += 1

    ready = deque(i for i in range(num_courses) if indegree[i] == 0)
    order = []
    while ready:
        node = ready.popleft()
        order.append(node)
        for nxt in adj[node]:
            indegree[nxt] -= 1
            if indegree[nxt] == 0:
                ready.append(nxt)

    return order if len(order) == num_courses else []
`;

export const template = {
  category: 'Graph',
  pattern: 'Topological order with indegree counts',
  templateName: 'kahn-topological-sort',
  title: 'Course schedule II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Yes or no answer', text: 'When only feasibility matters, keep the same loop and return a boolean from whether every node was taken.' },
    { name: 'Lexicographic order', text: 'Replace the queue with a min-heap so the smallest ready node is always taken first, which gives the smallest valid order.' },
    { name: 'Longest path or levels', text: 'Track the best distance to each node as it is taken, or process the queue in rounds, so the same pass also measures depth.' },
  ],
  patterns: [
    { name: 'Count what blocks each node', text: 'Indegree is the number of unfinished prerequisites, so a node is safe to process exactly when its count is zero.' },
    { name: 'Failure shows as missing nodes', text: 'A cycle never lets its nodes reach zero, so fewer taken nodes than the total proves that no valid order exists.' },
    { name: 'Queue of ready work', text: 'Each node enters the queue once, when its last prerequisite is taken, so the whole traversal takes time proportional to nodes plus edges.' },
  ],
};
