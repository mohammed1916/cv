// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the three-state depth-first search for a cycle in a directed graph: unvisited, in progress, finished.

const SIMILAR = [
  { number: 210, title: 'Course Schedule II', relation: 'variation_of', pattern: 'the same graph search, but the finish order is returned instead of a yes or no answer' },
  { number: 1462, title: 'Course Schedule IV', relation: 'variation_of', pattern: 'the same prerequisite graph, but each query asks whether one course is reachable from another' },
  { number: 269, title: 'Alien Dictionary', relation: 'similar_to', pattern: 'build precedence edges from ordered items, then detect a cycle or produce an order from the graph' },
];

const CODE = `def can_finish(num_courses, prerequisites):
    graph = [[] for _ in range(num_courses)]
    for course, prereq in prerequisites:
        graph[course].append(prereq)
    # 0 = unvisited, 1 = in progress on the current path, 2 = finished
    state = [0] * num_courses

    def has_cycle_from(node):
        if state[node] == 1:
            return True
        if state[node] == 2:
            return False
        state[node] = 1
        for nxt in graph[node]:
            if has_cycle_from(nxt):
                return True
        state[node] = 2
        return False

    for course in range(num_courses):
        if has_cycle_from(course):
            return False
    return True
`;

export const template = {
  category: 'Graph',
  pattern: 'Cycle detection in a directed graph with three node states',
  templateName: 'directed-cycle-three-state-dfs',
  title: 'Course schedule',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Return value', text: 'Return the topological order instead of a boolean by appending each node when it finishes and reversing the list at the end.' },
    { name: 'Edge direction', text: 'Reverse the stored edges when the statement names the prerequisite first; the three-state search stays the same.' },
    { name: 'Reachability queries', text: 'Keep the graph and run a search per query from the first node, checking whether the second node is reached.' },
  ],
  patterns: [
    { name: 'Gray node means a loop', text: 'Reaching a node that is still on the current path means the path has returned to itself, so a cycle exists.' },
    { name: 'Black node is reusable', text: 'A finished node was already proven safe, so it is skipped rather than searched again, which keeps the total work linear in nodes and edges.' },
    { name: 'Restart from every node', text: 'The outer loop starts a search from each node, so parts of the graph not reached from earlier searches are still checked.' },
  ],
};
