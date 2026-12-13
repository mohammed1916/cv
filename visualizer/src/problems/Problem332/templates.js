// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is Hierholzer's method for an Eulerian path: walk unused edges greedily in lexical order,
// and record each airport when it runs out of exits. The recorded order is reversed at the end.

const SIMILAR = [
  { number: 2097, title: 'Valid Arrangement of Pairs', relation: 'variation_of', pattern: 'a directed Eulerian path through edges, found with the same stack-based walk' },
  { number: 207, title: 'Course Schedule', relation: 'similar_to', pattern: 'a directed graph where a node is finished only after its outgoing edges are handled' },
  { number: 753, title: 'Cracking the Safe', relation: 'similar_to', pattern: 'an Eulerian circuit over a graph of states, built by walking unused edges and reversing the finish order' },
];

const CODE = `from collections import defaultdict

def find_itinerary(tickets):
    graph = defaultdict(list)
    for src, dst in sorted(tickets, reverse=True):
        graph[src].append(dst)
    route, stack = [], ["JFK"]
    while stack:
        airport = stack[-1]
        if graph[airport]:
            stack.append(graph[airport].pop())
        else:
            route.append(stack.pop())
    return route[::-1]
`;

export const template = {
  category: 'Graph',
  pattern: 'Eulerian path with a stack (Hierholzer)',
  templateName: 'hierholzer-eulerian-path',
  title: 'Reconstruct itinerary',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Start vertex', text: 'Change the start rule (for example, the smallest vertex with an odd out-degree). The walk and the reversal stay the same.' },
    { name: 'Circuit instead of path', text: 'When every vertex is balanced, the walk returns to its start. Check balance first, then run the same loop from any vertex.' },
    { name: 'Undirected edges', text: 'Mark each edge as used on both ends so it is consumed once. The stack and the reversed finish order are unchanged.' },
  ],
  patterns: [
    { name: 'Walk until stuck', text: 'Follow unused edges from the top of the stack until a vertex has none left. Every edge is consumed exactly once.' },
    { name: 'Record on dead end', text: 'A vertex is appended to the result only when it has no exits left, so the result is the path in reverse.' },
    { name: 'Lexical order by sorting', text: 'Sorting edges first and always taking the next smallest destination gives the lexically smallest valid order.' },
  ],
};
