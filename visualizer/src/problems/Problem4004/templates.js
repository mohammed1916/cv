// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the running flow on a circle: pass surplus forward and track the net units across each edge.

const SIMILAR = [
  { number: 134, title: 'Gas Station', relation: 'similar_to', pattern: 'running balance on a circular route' },
  { number: 2569, title: 'Minimum Moves to Balance Circular Array', relation: 'variation_of', pattern: 'move units around a circle' },
];

const CODE = `def min_neighbour_moves(nums):
    total = sum(nums)
    if total < 0:
        return -1
    flow = 0
    best = 0
    running = 0
    for x in nums:
        running += x
        flow = running
        best += abs(flow)
    return best
`;

export const template = {
  category: 'Greedy',
  pattern: 'Circular flow balance',
  templateName: 'circular-flow',
  title: 'Minimum moves to balance a circular array II',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Direction', text: 'Change the sign convention for flow across each edge.' },
    { name: 'Target', text: 'Shift each value by the target before computing flow.' },
    { name: 'Infeasible', text: 'Return the sentinel when the total cannot support the target.' },
  ],
  patterns: [
    { name: 'Net flow', text: 'The flow across each edge is the prefix balance.' },
    { name: 'Circular sum', text: 'The total decides whether a balance is possible.' },
    { name: 'Absolute flow', text: 'Each unit that crosses an edge costs one move.' },
  ],
};
