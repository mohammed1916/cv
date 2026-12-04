// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
// Every example below is authored for this visualizer; none is copied from a problem statement.

export const edgeExamples = {
  oneCell: { n: 1, startPos: [0, 0], s: 'LRUD' },
  topEdge: { n: 3, startPos: [0, 1], s: 'UDRL' },
  shortLoop: { n: 2, startPos: [1, 0], s: 'RLRD' },
  cornerStart: { n: 2, startPos: [0, 0], s: 'RDLU' },
  singleInstruction: { n: 2, startPos: [1, 1], s: 'U' },
  restart: { n: 3, startPos: [0, 2], s: 'LLD' },
}

// Simulate one suffix: stop at the first move that would leave the grid. Mirrors the algorithm's rule.
export function countSuffix({ n, startPos, s }, start) {
  let [row, col] = startPos
  let steps = 0
  for (let k = start; k < s.length; k++) {
    const nextRow = row + (s[k] === 'U' ? -1 : s[k] === 'D' ? 1 : 0)
    const nextCol = col + (s[k] === 'L' ? -1 : s[k] === 'R' ? 1 : 0)
    if (nextRow < 0 || nextCol < 0 || nextRow >= n || nextCol >= n) break
    row = nextRow
    col = nextCol
    steps++
  }
  return steps
}

// Phase-level explanations used for implementation beats. A frame's own message says what happened here.
const PHASE_WHY = {
  start: 'Each suffix starts again at the original cell, so the robot begins with the full grid and this instruction as its first move.',
  step: 'The move is accepted only because the new cell is still inside the grid, so the robot keeps counting.',
  stop: 'The next move would leave the grid, so no later instruction in this suffix can be executed.',
  done: 'Every starting index has its own count, and they are returned in order.',
}

const IMPLEMENTATION_PHASES = {
  'pick-start': ['start'],
  'execute-step': ['step'],
  'stop-edge': ['stop'],
  'result': ['done'],
}

const TEXT = {
  'input-output': 'The input is a JSON object with the grid size n, the robot start as [row, col], and a string of instructions s made of L, R, U and D. The output is one count per starting index of s.',
  'expected-answer': 'Each count is the number of instructions the robot executes from that index before the next move would leave the grid. The answer is the list of those counts.',
  'move-rule': 'A move is applied only when the new row and column both stay between 0 and n - 1. A move that would cross the boundary ends that suffix, and it is not counted.',
  'edge-empty-input': 'The problem needs at least one instruction. The visualizer rejects an empty string before any step runs, so there is no suffix to count.',
  'restart-per-suffix': 'The same start cell is used for every suffix. Starting later in the string does not move the robot; it only changes which instructions are run.',
  'stop-at-boundary': 'The check happens before the move is accepted. Once a move would leave the grid, that suffix is finished, even if later instructions would have come back inside.',
  'count-from-start': 'For one start, the count is just the number of accepted moves. Every accepted move increases the count by one.',
  'simulate-each-suffix': 'Run the instructions from each start in turn, with a boundary check before every move. It is direct and correct, and its work grows with the square of the instruction length.',
  'whole-grid-search': 'Tracking every cell the robot could reach would need the full grid for each start. It is correct for small grids, but it adds state that the instructions alone do not need.',
  'running-bounds': 'The robot leaves the grid when its displacement from the start passes the room left in one direction. Prefix bounds could find the exit point faster, but the idea needs more bookkeeping than this visualizer shows.',
  'chosen-strategy': 'Simulate each suffix with the boundary check before each move. The limits of this visualizer keep the grid and instruction lengths small, so the direct method is clear and enough.',
}

const EDGE = {
  'edge-one-cell': 'On a one-cell grid, every move leaves the grid. Every count is therefore zero, for all starting indices.',
  'edge-top-boundary': 'The first instruction goes up from the top row, so start 0 counts zero. Later starts go down and come back, so their counts are larger.',
  'edge-short-loop': 'A short loop can stay inside for a few moves and then leave on a later move. The count includes only the moves before that boundary move.',
  'edge-corner-start': 'Starting in a corner means some moves leave immediately. Here the robot walks a full loop and returns to the corner, so the first start counts all four moves.',
  'edge-single-instruction': 'With one instruction, the count is either one or zero. It is one only when that single move stays inside the grid.',
  'edge-return-to-start': 'A walk that returns to its start cell is still counted move by move. Returning to the start does not stop the robot.',
  'edge-restart-each-suffix': 'Each starting index restarts at the original cell, so a later start can count more moves than an earlier one when the earlier start hits a boundary first.',
  'edge-empty-input': 'An empty instruction string is rejected by the input check. The answer needs at least one start, so the visualizer does not run the algorithm.',
}

// One beat per frame for the implementation scenes; a text beat when no frame of that phase exists.
export function getLearningSteps({ scene, run }) {
  const phases = IMPLEMENTATION_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const steps = run.frames.filter(frame => phases.includes(frame.kind ?? frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[step.phase] ?? ''} ${step.message ?? ''}`.trim(), step }))
    return [{ title: scene.title, narration: scene.id === 'stop-edge' ? 'No move in this input leaves the grid, so the stop step does not run.' : scene.title }]
  }
  return [{ title: scene.title, narration: EDGE[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
