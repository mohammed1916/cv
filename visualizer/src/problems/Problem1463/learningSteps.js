// Pure scene logic for the guided story. No JSX here, so the node tests can import it directly.
import { buildTrace } from './algorithm.js'

// Fixed edge-case inputs. Each requirement scene states the answer for its input, and the test checks it.
export const EDGE_CASES = {
  'one-row': { grid: [[5, 6, 7]], answer: 12 },
  'two-columns': { grid: [[1, 2], [3, 4], [5, 6]], answer: 21 },
  'repeated-values': { grid: [[7, 7, 7], [7, 7, 7]], answer: 28 },
  'shared-cell': { grid: [[1, 0, 1], [0, 9, 0]], answer: 11 },
  'all-zero': { grid: [[0, 0, 0], [0, 0, 0]], answer: 0 },
  'max-values': { grid: [[100, 100, 100], [100, 100, 100]], answer: 400 },
  'wall-moves': { grid: [[1, 2, 3], [4, 5, 6]], answer: 15 },
  'largest-board': { grid: Array.from({ length: 10 }, (_, r) => Array.from({ length: 8 }, (_, c) => (r * 37 + c * 53) % 101)), answer: 1515 },
}

const EDGE_TEXT = {
  'one-row': 'This board has one row, so neither robot can move down. They start on the first and last columns, and those are the only cells they collect. For the board shown, the answer is 5 + 7 = 12, and the middle cell is never collected.',
  'two-columns': 'With only two columns, the robots start in different columns and can swap columns on every row. Both robots therefore cover both cells of each row. For the board shown, the answer is 1 + 2 + 3 + 4 + 5 + 6 = 21.',
  'repeated-values': 'Equal values do not change the rule, because separate cells each count. The robots can stay apart in both rows and collect 7 + 7 on each row. For the board shown, the answer is 28.',
  'shared-cell': 'When both robots stand on the same cell, that cell is collected once, not twice. Both robots can meet on the middle cell of the second row. The answer is 1 + 1 on the first row plus 9 once on the second, so 11, not 20.',
  'all-zero': 'If every cell is empty, no route collects anything. The solver still walks every row, but every total stays 0. For the board shown, the answer is 0.',
  'max-values': 'Every cell can hold 100 cherries, so the total is simply the number of collected cells times 100. Each row gives 100 + 100 here. For the board shown, the answer is 400.',
  'wall-moves': 'A robot in the first column cannot move left, and one in the last column cannot move right. Those moves are simply not available. For the board shown, the best finish puts the left robot on column 1 and the right one on column 2, so the answer is 1 + 3 + 5 + 6 = 15.',
  'largest-board': 'The largest allowed board has 10 rows and 8 columns. Each row then needs a table of 8 by 8 column pairs, so the table is much larger than in the small examples. For this board, the answer is 1515.',
}

const TEXT = {
  ...EDGE_TEXT,
  'input-output': 'The input is a grid of cherry counts with 1 to 10 rows and 2 to 8 columns, and every row has the same length. Each count is a whole number from 0 to 100. The output is the most cherries the two robots can collect together.',
  'two-robots': 'Two robots start on the top row, one in the first column and one in the last. On each step a robot moves down one row and shifts one column left, stays, or shifts right. A robot collects a cell\'s cherries when it lands there.',
  'state-is-columns': 'After a row is finished, the cherries still to come depend only on where the two robots stand, not on the route they took. So the state for one row is the pair of columns (a, b). This is why one table per row is enough.',
  'nine-moves': 'Each robot shifts by minus one, zero, or plus one column. Combining the two robots gives nine possible moves from one column pair to the next. So each table entry only needs to look at a three by three block of the previous row.',
  'keep-best-per-pair': 'Two different routes can end on the same column pair with different totals. From that pair on, both routes have exactly the same choices left, so the smaller total can never win. Each pair therefore keeps only its best total.',
  'brute-force': 'Try every route for both robots and add up each pair. Each robot has up to three choices per row, so the number of route pairs grows about nine-fold with every row. The method is simple to write, but its cost is exponential in the number of rows, so it is far too slow for a tall board.',
  'top-down-memo': 'Write the same choices as a recursion from the top row down, and cache each result by row and column pair. Its cost matches the table, about rows times columns squared times nine. It needs recursion and a cache, so it is more code and goes deep on tall boards.',
  'one-robot-at-a-time': 'Find the best single route for the left robot, then find the best route for the right robot around it. This is quick and simple, at about rows times columns work. The first robot\'s route can block the second, so the result is not guaranteed to be the best total.',
  'chosen-table': 'Keep one table per row, indexed by the two columns, and build each row from the previous one with the nine moves. Shared cells are counted once, and the answer is the largest entry in the last row. The cost is about rows times columns squared times nine time, and columns squared space.',
  'complete-execution': 'The full walkthrough runs the same steps on the current input, from the start state to the returned total.',
}

// Implementation: one scene per trace operation (frame phase). Each beat is one frame.
const OPERATION = {
  'start-state': { phase: 'start', lead: 'Place both robots on the top row and count their starting cells before any move.' },
  'row-update': { phase: 'transition', lead: 'Build each new row from the previous table. A column pair takes its best predecessor among the nine it could come from, then adds its own cherries.' },
  'best-finish': { phase: 'answer', lead: 'After the last row, the answer is the largest total over every column pair, because the robots may finish on any pair.' },
  'return-total': { phase: 'done', lead: 'The last operation returns that largest total as the answer.' },
}

const sceneTitle = scene => scene.title ?? scene.id

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (EDGE_CASES[id]) {
    const { grid, answer } = EDGE_CASES[id]
    const trace = buildTrace({ grid })
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return [{ title: sceneTitle(scene), narration: EDGE_TEXT[id], edge: { grid, answer } }]
  }
  if (OPERATION[id]) {
    const { phase, lead } = OPERATION[id]
    const frames = (run?.frames ?? []).filter(frame => frame.phase === phase)
    if (!frames.length) return [{ title: sceneTitle(scene), narration: 'With one row there are no row updates to make.', frame: null }]
    return frames.map(frame => ({ title: sceneTitle(scene), narration: `${lead} ${frame.message}`, frame }))
  }
  if (TEXT[id]) return [{ title: sceneTitle(scene), narration: TEXT[id] }]
  return []
}
