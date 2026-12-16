// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template runs a BFS for fire arrival times, then binary searches the largest wait that still lets the player reach the safehouse.

const SIMILAR = [
  { number: 1293, title: 'Shortest Path in a Grid with Obstacles Elimination', relation: 'similar_to', pattern: 'BFS on a grid with a resource limit' },
  { number: 1631, title: 'Path With Minimum Effort', relation: 'similar_to', pattern: 'shortest path with a threshold on each step' },
];

const CODE = `function maxWait(grid) {
  const fire = fireTimes(grid)
  const check = wait => canReach(grid, fire, wait)
  let lo = 0
  let hi = 1000000000
  let answer = -1
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (check(mid)) { answer = mid; lo = mid + 1 }
    else hi = mid - 1
  }
  return answer
}`;

export const template = {
  category: 'Graph',
  pattern: 'BFS with a binary search on the answer',
  templateName: 'bfs-binary-search-wait',
  title: 'Escape the spreading fire',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Wait feasibility', text: 'Test a wait by simulating the player with fire arrival times, then search on the wait.' },
    { name: 'Safehouse tie', text: 'Arriving at the same time as the fire counts as unsafe for the player, except at the safehouse.' },
    { name: 'Unreachable', text: 'If no wait works, the answer is -1.' },
  ],
  patterns: [
    { name: 'Multi-source BFS', text: 'All fire cells start the BFS together to find when each cell burns.' },
    { name: 'Monotone predicate', text: 'If a wait works, a shorter wait also works, so binary search applies.' },
    { name: 'Bounded search', text: 'The upper bound is a large safe value, so the search always terminates.' },
  ],
};
