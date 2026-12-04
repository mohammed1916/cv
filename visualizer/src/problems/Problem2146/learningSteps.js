// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from a problem statement.
export const edgeExamples = {
  startItem: { grid: [[3, 1], [1, 1]], pricing: [2, 4], start: [0, 0], k: 1 },
  walls: { grid: [[2, 3, 0, 9], [1, 1, 0, 4], [1, 1, 0, 2]], pricing: [2, 4], start: [0, 0], k: 3 },
  noItems: { grid: [[1, 6], [7, 1]], pricing: [2, 5], start: [0, 0], k: 2 },
  distanceTie: { grid: [[1, 4], [3, 1]], pricing: [2, 5], start: [0, 0], k: 2 },
  rowColTie: { grid: [[1, 5], [5, 1]], pricing: [5, 5], start: [0, 0], k: 2 },
  kLarger: { grid: [[2, 1], [1, 3]], pricing: [2, 3], start: [0, 0], k: 20 },
}

// Map each implementation scene to the trace frame phases it draws from.
const FRAME_PHASES = {
  'impl-start': ['start'],
  'impl-visit': ['visit'],
  'impl-item': ['item'],
  'impl-rank': ['rank'],
  'impl-done': ['done'],
}

const PHASE_NOTE = {
  start: 'The queue holds only the start cell at distance zero, so the search begins there.',
  visit: 'Its unvisited non-wall neighbours get one more step of distance and join the back of the queue.',
  item: 'The cell is recorded as a candidate with its distance, price, row and column, and the search keeps going.',
  rank: 'The candidates are sorted by distance, then price, then row, then column, so their front is the ranking.',
  done: 'The first k candidates are returned as [row, column] pairs, in ranked order.',
}

const IMPLEMENTATION_FALLBACK = {
  'impl-start': 'The search always starts at the start cell, so this step always runs.',
  'impl-visit': 'Every cell the search reaches is visited once, and each visit expands its neighbours. This input has no such visit to show.',
  'impl-item': 'No reachable cell has a price inside the range for this input, so no item is recorded. The step does not run.',
  'impl-rank': 'The candidates are sorted before the answer is taken. This input has no candidates to sort.',
  'impl-done': 'The answer is the first k candidates, or an empty list when none qualify.',
}

const TEXT = {
  'input-output': 'The input is a JSON object with a grid, a pricing range, a start cell and k. The grid has one to eight rows of equal length, where 0 is a wall, 1 is empty ground and 2 to 9 is the price of an item. The output is the first k qualifying positions in ranked order, each written as [row, column].',
  'expected-answer': 'For the current input, the answer is the ranked list of positions shown in the example. The list is never longer than k, and it is shorter when fewer items qualify. Each position is reachable from the start and priced inside the range.',
  'rule-ranking': 'An item qualifies when its price lies between the low and high values of pricing, inclusive, and a walk through non-wall cells reaches it from the start. Qualifying items are ranked by distance, then price, then row, then column. The answer keeps the first k of that order.',
  'edge-start-item': 'The start cell is zero steps from itself, so a start cell priced inside the range is the first ranked item. It needs no special case because the search records it like any other cell. The example starts on a cell priced 3 inside the range [2, 4].',
  'edge-walls-block': 'Walls are cells with value 0 that a walk cannot enter. A priced cell behind a wall line is unreachable, so it never enters the ranking even when its price is in range. The example has two in-range cells cut off by a wall column.',
  'edge-no-items': 'When no reachable cell has a price inside the range, nothing is ranked. The answer is an empty list, not an error. The example has only prices outside the range [2, 5].',
  'edge-distance-tie': 'Two items at the same distance are ordered by price, with the lower price first. The example places a price 3 item and a price 4 item both one step from the start, so the price 3 item comes first.',
  'edge-row-col-tie': 'When distance and price both match, the row decides, and the column decides only when the rows also match. The example has two items priced 5, both one step away, so the item in the smaller row comes first.',
  'edge-k-larger': 'When k is bigger than the number of qualifying items, the answer contains every qualifying item and nothing is repeated. The example has two qualifying items and k set to 20.',
  'edge-single-cell': 'A one by one grid holds only the start cell, so the search visits just that cell. The answer is that cell when its price lies in the range, and an empty list otherwise.',
  'edge-price-bounds': 'The price range is inclusive at both ends, so a price equal to low or equal to high qualifies. Prices just outside the range do not. Comparing with less-than-or-equal on both sides keeps this exact.',
  'bfs-distance': 'Walking distance is the fewest steps through non-wall cells, and a breadth-first search finds it level by level. Each cell is first reached by its shortest route, so its distance can be recorded when it is queued. Walls are never entered.',
  'rank-tuple': 'The ranking is a tuple: distance, then price, then row, then column. Sorting candidates by the whole tuple gives the order the problem asks for. Each later part only breaks ties left by the parts before it.',
  'stop-at-k': 'Once the candidates are sorted, the answer is their first k entries. Nothing after position k can change the output. The work is the search plus one sort, with no extra selection step.',
  'dfs-distance': 'A depth-first search also reaches every reachable cell, but it does not find shortest distances. A long winding path can reach a cell before a shorter one does, so the recorded distance can be too large. The ranking would then be wrong.',
  'heap-top-k': 'A min-heap of size k could keep only the best candidates while scanning, which saves memory when k is small. The ranking tuple is still compared on every push and pop. The grid is at most eight by eight, so sorting all candidates is simple and clear.',
  'bfs-per-item': 'Another route runs a separate shortest-path search from the start to each item. It gives the same answer, but it repeats a search for every candidate. One breadth-first search already gives every distance at once.',
  'chosen-strategy': 'Use one breadth-first search from the start to get every reachable distance, then sort the qualifying items by the ranking tuple and take k. This is the simplest correct method, with a single search and one sort. Each cell is visited once.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    const steps = run ? run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase)) : []
    if (steps.length) {
      return steps.map(step => ({
        title: scene.title,
        narration: `${step.message} ${PHASE_NOTE[step.kind ?? step.phase]}`,
        step,
      }))
    }
    return [{ title: scene.title, narration: IMPLEMENTATION_FALLBACK[scene.id] }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
