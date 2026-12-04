// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  allOConverted: 'OOOOO',
  finalShifted: 'OXX',
  singleX: 'X',
  windowConvertsO: 'XOXXO',
  loneAfterBlock: 'XOOOX',
  longRun: 'XXXXXX',
}

// Which edge example each edge-case scene uses.
export const EDGE_INPUT = {
  'edge-already-converted': 'allOConverted',
  'edge-final-shifted': 'finalShifted',
  'edge-smallest-all-x': 'singleX',
  'edge-adjacent-pair': 'finalShifted',
  'edge-window-converts-o': 'windowConvertsO',
  'edge-lone-x-after-block': 'loneAfterBlock',
  'edge-long-run': 'longRun',
  'edge-alternating': 'windowConvertsO',
}

// Implementation scene id -> trace phase whose frames it draws from.
export const IMPLEMENTATION_PHASE = {
  'init-moves': 'start',
  'convert-window': 'window',
  'jump-past': 'skip',
  'return-moves': 'done',
}

const WHY = {
  start: 'The scan begins at the first character with no moves yet.',
  window: 'An uncovered X must be covered by some move, and the leftmost one is the safe place to start. The window then reaches as far right as it can.',
  skip: 'The move has settled three positions, so the scan jumps past them instead of revisiting them.',
  done: 'No uncovered X is left to scan. The count of moves is the answer.',
}

const TEXT = {
  'input-output': 'The input is a JSON object whose s field is a string of 1 to 60 characters, each X or O. The output is the fewest moves that turn every X into O, where each move converts three consecutive characters. A move must fit inside the string, so near the end the window slides left.',
  'expected-answer': 'For the current input, the answer is the number of moves the trace counts. Characters that are already O cost nothing, and each move settles up to three characters.',
  'convert-rule': 'One move selects three consecutive characters and turns them all into O. An O inside the selection stays O, so it costs nothing extra. The goal is a string with no X left.',
  'edge-already-converted': 'A string with no X has nothing to convert, so no move is needed. The answer is 0 for every all-O string. The trace reaches its result without any window step.',
  'edge-final-shifted': 'An X near the end still needs a full three-character move. The move slides left so it fits inside the string, and the O before it stays O. For OXX the answer is 1.',
  'edge-smallest-all-x': 'A single X is the shortest string with an X. The window cannot be three characters wide here, so the visualizer clamps it to the one character that exists. One move still turns that X into O, and the answer is 1.',
  'edge-adjacent-pair': 'Two X characters side by side share one window, so the first move already covers the second. Neither X needs its own move. For OXX, one move is enough.',
  'edge-window-converts-o': 'A window can cover an O that sits between two X characters. That O stays O, and the move still counts once. For XOXXO the first window covers X, O and X, and the trace then needs one more move.',
  'edge-lone-x-after-block': 'After a converted window, the scan resumes three positions later. A lone X that follows a block of O is a new uncovered X, so it needs its own move. For XOOOX the answer is 2.',
  'edge-long-run': 'A run of six X characters is covered in blocks of three. The first window ends at position 2, and the next window starts at position 3. For XXXXXX the answer is 2.',
  'edge-alternating': 'Alternating X and O still counts each X that is not already covered. In XOXXO the first window covers the first X, the O and the third X, so the scan jumps to position 3 and needs one more move. The answer is 2.',
  'leftmost-x': 'Scan from the left. Every X to the left of the current position is already O, so only moves that cover this X still matter. The leftmost uncovered X therefore forces the next move.',
  'window-reach': 'Among the windows that cover the leftmost uncovered X, the one that starts exactly at that X reaches furthest right. Reaching further can only cover more later X characters with the same single move. So starting at the X is never worse.',
  'skip-covered': 'After a window is chosen, the next X that still matters is at or after the position three steps later. The covered positions are O now and need no further thought. Each step moves the scan forward, so the work stays linear.',
  'try-every-window': 'One option is to try every placement of windows and keep the cheapest set. It is correct, but the number of choices grows quickly with the length of the string. It is a useful reference for checking small cases, not the final method.',
  'prefix-dp': 'A prefix DP stores the fewest moves needed for each prefix of the string. Each position is either already O or the end of a window of three, so each cell has only a few transitions. It is correct and linear, but it needs an array the greedy scan does not.',
  'run-lengths': 'Counting runs of X and adding ceil(run / 3) looks plausible, but it fails when one window spans an O between two X characters. XOX needs one move, while counting the runs gives two. So this shortcut is rejected.',
  'chosen-strategy': 'Use the leftmost-X greedy scan. At each uncovered X it counts one move and jumps three positions ahead. It makes one pass, uses constant extra space, and rests on the leftmost-window argument.',
}

// One beat per matching trace frame for implementation scenes: the reason for the phase, then the frame's own message.
// Every other scene gets a single text beat.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${WHY[phase]} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${WHY[phase]} This step is not reached for the current input.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
