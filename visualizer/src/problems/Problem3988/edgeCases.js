// Edge cases for 3988, split by origin. Expected answers come from the solver (buildTrace), not typed in here.
// Case shape: { id, title, origin, tag, derivationTrace, inputExample, description, testCriteria }
export const TAGS = ['Limit', 'Size', 'Count', 'Shape']

const REQUIREMENT_CASES = [
  { id: 'req-ceiling', title: 'Target above the ceiling', origin: 'requirements', tag: 'Limit',
    derivationTrace: 'Requirement: blocking cells only removes routes → a free grid sets the maximum',
    inputExample: '{"m":1,"n":6,"k":3}', description: 'A single row has only one route, so a target of three is out of reach and the answer is an empty list.',
    testCriteria: 'The result is an empty list and the trace stops at the limit check.' },
  { id: 'req-single-cell', title: 'A single cell', origin: 'requirements', tag: 'Size',
    derivationTrace: 'Requirement: the start cell is also the end cell → it counts as one route',
    inputExample: '{"m":1,"n":1,"k":1}', description: 'The only cell is both the start and the finish, so it must be open and it holds exactly one route.',
    testCriteria: 'The grid is one open cell and the corner count matches k.' },
  { id: 'req-exact-count', title: 'Square grid with a small target', origin: 'requirements', tag: 'Count',
    derivationTrace: 'Requirement: the corner count must equal k exactly → the DP over free cells must agree',
    inputExample: '{"m":4,"n":4,"k":2}', description: 'Routes add up cell by cell from above and from the left. The final corner must show exactly the requested count, not more.',
    testCriteria: 'The corner count shown in the final frame equals k.' },
  { id: 'req-largest', title: 'Largest grid', origin: 'requirements', tag: 'Size',
    derivationTrace: 'Requirement: sizes up to 10 by 10 → the construction must stay within bounds',
    inputExample: '{"m":10,"n":10,"k":4}', description: 'At the largest allowed size every planned cell still lies inside the grid, and the corner check still runs.',
    testCriteria: 'All planned cells are within the grid and the corner count equals k.' },
]

const STRATEGY_CASES = [
  { id: 'strat-corridor', title: 'Two-row corridor', origin: 'strategy', tag: 'Shape',
    derivationTrace: 'Strategy: a two-row strip k columns wide → each route steps down at one of k columns',
    inputExample: '{"m":2,"n":6,"k":2}', description: 'The top row is open, and the second row is open only over the last k columns. A route can step down at any of those columns.',
    testCriteria: 'The open cells form a full top row and a short second row, and the corner count equals k.' },
  { id: 'strat-swap', title: 'Narrow grid, swapped strip', origin: 'strategy', tag: 'Shape',
    derivationTrace: 'Strategy: when n is smaller than k, build the strip sideways → it still gives k routes',
    inputExample: '{"m":6,"n":2,"k":3}', description: 'The number of columns is too small for a strip of three, so the strip is built across the rows instead and then transposed back.',
    testCriteria: 'The returned grid has the requested number of rows and columns and the corner count equals k.' },
  { id: 'strat-diamonds', title: 'Two diamonds for four routes', origin: 'strategy', tag: 'Count',
    derivationTrace: 'Strategy: k equal to 4 on a grid at least 3 by 3 → two blocks in sequence multiply to 4',
    inputExample: '{"m":3,"n":3,"k":4}', description: 'Two small blocks joined corner to corner multiply their route counts, so 2 × 2 reaches 4 without a long strip.',
    testCriteria: 'The diamond cells are open, the rest are blocked, and the corner count equals 4.' },
  { id: 'strat-tall-strip', title: 'Tall grid with a short strip', origin: 'strategy', tag: 'Count',
    derivationTrace: 'Strategy: a tall grid keeps the strip on its two top rows → the extra rows only extend the right edge',
    inputExample: '{"m":7,"n":3,"k":3}', description: 'The strip occupies the top rows and the right edge carries the rest of the grid down, so the route count is set by the strip alone.',
    testCriteria: 'The rows below the strip are open only on the right edge and the corner count equals k.' },
]

export const edgeCases = {
  requirements: REQUIREMENT_CASES,
  strategy: STRATEGY_CASES,
  tags: TAGS,
}
