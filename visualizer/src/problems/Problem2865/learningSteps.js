// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching examples for the edge-case scenes. They are written for this lesson, not copied from any problem statement.
export const edgeExamples = {
  single: [7],
  plateau: [2, 2, 2, 2],
  rising: [1, 2, 3, 4],
  valley: [5, 1, 5],
  spike: [1, 20, 1],
  mixed: [4, 2, 6, 3, 1],
}

// Reference answer for a small heights list, found by trying every peak with running minima (no stacks).
export function bestMountain(heights) {
  let best = 0
  for (let peak = 0; peak < heights.length; peak++) {
    let total = heights[peak]
    let low = heights[peak]
    for (let k = peak - 1; k >= 0; k--) { low = Math.min(low, heights[k]); total += low }
    low = heights[peak]
    for (let k = peak + 1; k < heights.length; k++) { low = Math.min(low, heights[k]); total += low }
    best = Math.max(best, total)
  }
  return best
}

// Each trace phase is one implementation scene; its beats are the trace frames carrying that phase.
const SCENE_PHASE = {
  'setup-arrays': 'setup',
  'left-sweep': 'left',
  'right-sweep': 'right',
  'peak-totals': 'best',
  'return-best': 'done',
}

const PHASE_WHY = {
  setup: 'Both sums start at zero, one slot per tower.',
  left: 'Walking left to right, a tower can only be capped by a shorter tower before it.',
  right: 'Walking right to left, a tower can only be capped by a shorter tower after it.',
  best: 'Each peak now has a left sum and a right sum, so its mountain total is their combination.',
  done: 'The largest mountain total over all peaks is the answer.',
}

const TEXT = {
  'input-output': 'The input is an array maxHeights of 1 to 12 integers, each from 1 to 20. The output is the largest total of a mountain-shaped height list that stays under each cap.',
  'expected-answer': 'For the current input, the answer is the best total over every peak. Each tower gets one height, so the answer is a single number.',
  'requirement-rule': 'Every tower picks a height no larger than its cap. The chosen heights must rise to one peak and then fall, so no valley appears on either side.',
  'edge-single-tower': 'With one tower, the peak is that tower. Its best height is its cap, so the answer is the cap itself.',
  'edge-plateau': 'When every cap is equal, the whole row can keep its full height. The peak can be any tower, and the total is the sum of all caps.',
  'edge-rising-boundary': 'When the caps rise to the right, the best peak is the last tower. Everything to its left is capped by smaller towers, so the mountain climbs to the boundary.',
  'edge-valley': 'A tower lower than both neighbours limits the mountain on either side. Choosing the high tower as the peak forces its neighbour down to the valley height.',
  'edge-spike': 'One very tall tower surrounded by short ones is a trap for the peak choice. The short neighbours cap the tall tower, so the spike alone is not the answer.',
  'edge-height-limits': 'Heights run from 1 to 20. A height of 1 is still a valid tower, and the total must count it as a real height rather than skip it.',
  'edge-max-towers': 'Twelve towers is the largest case the visualiser draws. Every peak still needs both sides, so the work grows with the tower count.',
  'edge-invalid-input': 'An empty list, a list longer than twelve, or a height outside 1 to 20 is rejected before any step runs. The answer is only defined for valid heights.',
  'peak-choice': 'The mountain has one peak, and the peak is the only tower that keeps its full cap. Every other tower is capped by the peak side it stands on.',
  'cap-rule': 'Going away from the peak, a tower may be lowered but never raised. So each tower takes the smallest cap it meets on the way to the peak.',
  'stack-memory': 'A monotonic stack remembers the towers that could still cap a later tower. Popping towers that are not smaller than the current one keeps the stack short.',
  'scan-each-peak': 'The simplest method tries every peak and scans outward from it, taking running minima on each side. It is correct, and it takes time proportional to the square of the tower count.',
  'running-minimum': 'For a fixed peak, a running minimum gives each side its capped heights. Recomputing that minimum for every peak repeats work that the stack can reuse.',
  'monotonic-stack-sums': 'A stack of previous smaller towers lets each tower reuse the sum already built for its nearest smaller neighbour. Every tower enters and leaves the stack once, so the work is linear.',
  'chosen-strategy': 'Use the monotonic stack twice, once per direction, then try every peak once. The stacks supply each side sum, so the scan stays linear.',
}

const EDGE_TEXT = {
  'edge-single-tower': 'Single-tower case: the answer is the cap. Say it aloud before the trace runs.',
}

// One beat per trace frame for the implementation scenes; a single narrated beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: EDGE_TEXT[scene.id] ?? TEXT[scene.id] ?? scene.title }]
}
