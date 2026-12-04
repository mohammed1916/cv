// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are not copied from any problem statement.
export const edgeExamples = {
  single: [5],
  twoStones: [9, 4],
  equal: [6, 6, 6, 6],
  largeEnds: [100, 2, 3, 100],
  long: [8, 15, 3, 21, 9, 12, 4, 18],
}

// The phase each implementation scene draws from. The walkthrough scene uses the whole trace.
const PHASE_OF_SCENE = { 'phase-base': 'base', 'phase-choose': 'choose', 'phase-done': 'done' }

// The choose frame for interval i..j: both removals, the opponent's reply, and the kept value.
function chooseNarration(step) {
  const { interval, takeLeft, takeRight, table } = step.snapshot
  const [i, j] = interval
  return [
    `The interval ${i}..${j} is the row still in play when this player moves.`,
    `Taking the left stone scores ${takeLeft}: the sum of ${i + 1}..${j} minus the best the opponent can get from that row.`,
    `Taking the right stone scores ${takeRight} by the same rule, so the player keeps the larger value, ${table[i][j]}.`,
  ].join(' ')
}

function baseNarration() {
  return 'Every single stone is an interval of length one. The player who must take it has no later move to score, so its value is 0. The table diagonal starts at 0 for every stone.'
}

function doneNarration(run) {
  const n = run.input.length
  if (n === 1) return 'The row holds one stone, so no move is made and the score difference is 0. No choose step runs for a single stone.'
  return `The whole row is the interval 0..${n - 1}. Its table cell holds the best score difference for the first player, which is ${run.result}. That cell is the answer.`
}

const TEXT = {
  'input-output': 'The input is a row of stones, each a whole number from 1 to 100. Players alternate removing a stone from either end of the row. The answer is the best score difference the first player can force.',
  goal: 'The player who removes a stone scores the sum of the stones that remain. The game ends when one stone is left. The answer is the first player’s total minus the second player’s total under best play.',
  'remaining-sum': 'Each move scores the sum of the stones still on the row after the removal, not the stone that was removed. Prefix sums give any remaining range in one subtraction. Only the interval still in play matters for the next choice.',
  'opponent-reply': 'After a removal, the opponent plays the remaining row and scores the same way. So a move’s net gain is the remaining sum minus the opponent’s best difference on that smaller row. The best move maximizes that net gain.',
  'both-ends': 'A player may remove from the left or from the right, so every interval has exactly two next states. Removing the left stone leaves i+1..j, and removing the right stone leaves i..j-1. Both must be considered.',
  'edge-single-stone': 'A row with one stone has no move, so the game is already over and the score difference is 0. The visualizer returns 0 without running any choose step. Example input: [5].',
  'edge-two-stones': 'With two stones, the first player removes one and the other stone is the remaining sum, so the move scores that stone. The opponent then has a single stone and scores nothing more. Example input: [9, 4] gives 9, the larger value.',
  'edge-equal-stones': 'When every stone is equal, the choices look alike, but intervals of different lengths still have different sums. The table therefore keeps a separate cell for each interval rather than reusing one value. Example input: [6, 6, 6, 6].',
  'edge-large-ends': 'Large stones at both ends can be removed first, which decides which large stone the opponent may later face. A large stone in the middle stays in the remaining sum for longer. The table compares both ends for every interval instead of always taking the bigger end. Example input: [100, 2, 3, 100].',
  'edge-long-row': 'A longer row has many more intervals, one for every pair of ends that is at least two stones apart. Eight stones give 28 intervals of length two or more. Each of them is filled from the shorter intervals it depends on. Example input: [8, 15, 3, 21, 9, 12, 4, 18].',
  'subtract-opponent': 'The score of a move is not the whole reward, because the opponent answers next. Subtracting the opponent’s best difference on the smaller row gives the net gain of that move. The value of an interval is the better of its two net gains.',
  'shorter-intervals': 'Every interval of length k depends only on intervals of length k minus 1. So if the table fills lengths in increasing order, every value it needs is already known. No cell is computed before its dependencies.',
  'prefix-sums': 'The remaining sum after a removal is a contiguous range of the row. Prefix sums store running totals, so a range sum is one subtraction. Each cell then costs a constant amount of work beyond its two lookups.',
  'alt-full-recursion': 'Plain recursion tries every removal order. The same range of stones is reached by many different orders, so the same work repeats. The number of orders grows exponentially with the length of the row.',
  'alt-greedy-end': 'A greedy player removes the end that gives the bigger immediate score. This ignores the opponent’s reply, so it can give up a difference that a slower plan would win. The solution does not use it, because every reply has to be considered.',
  'alt-interval-table': 'Store the best difference for each interval in a table and reuse it. Each interval is computed once, and the answer is the entry for the full row. The work is about n squared cells, each with constant cost.',
  'chosen-interval-table': 'Use an interval table filled by growing length, with prefix sums for the remaining totals. Each cell takes the larger of removing the left or the right stone. The entry for the full row is the answer.',
}

const EDGE_SCENES = ['edge-single-stone', 'edge-two-stones', 'edge-equal-stones', 'edge-large-ends', 'edge-long-row']

// One beat per frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (phase) {
    if (!run) return []
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: scene.title, narration: `No ${phase} step runs for this input.` }]
    return frames.map(step => ({
      title: scene.title,
      narration: phase === 'choose' ? chooseNarration(step) : phase === 'base' ? baseNarration() : doneNarration(run),
      step,
    }))
  }
  if (scene.id === 'algorithm-trace') return []
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export { EDGE_SCENES }
