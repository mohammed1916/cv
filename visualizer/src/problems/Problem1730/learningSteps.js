// Scene-to-trace mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace, parseInput } from './algorithm.js'

// Authored teaching grids for the edge-case scenes. They are written for this visualizer, not copied from a problem statement.
export const edgeExamples = [
  { id: 'adjacent-food', label: 'Adjacent food', input: '["*#"]' },
  { id: 'enclosed-food', label: 'Food is enclosed', input: '["*OX","XXX","X#O"]' },
  { id: 'single-corridor', label: 'Only one open corridor', input: '["*OOOX","XXXO#"]' },
]

const edgeRun = id => buildTrace(parseInput(edgeExamples.find(example => example.id === id).input))

// Why each phase matters. Frames supply the concrete message; these sentences supply the reason.
const PHASE_NOTE = {
  start: 'The queue holds only the start cell at distance zero. Every other cell is still unseen.',
  visit: 'Cells leave the queue in order of distance, so each open neighbour is one step farther. A neighbour joins the queue once, the first time it is seen.',
  found: 'The first food to leave the queue is the nearest, because the queue never gets out of distance order. The search can stop here.',
  done: 'The answer is the distance recorded for that food, or -1 when the queue empties before any food is taken.',
}

const IMPLEMENTATION = ['start', 'visit', 'found', 'done']

const TEXT = {
  'input-output': 'The input is a JSON array of grid rows, each row using * # O and X. The output is the fewest steps from the * cell to any # cell, or -1 when no food can be reached. The visualizer caps the grid at 8 by 8.',
  'expected-answer': 'For the grid shown, the answer is -1 because its food is walled in. Every other grid is answered the same way, by the distance of the nearest reachable food.',
  'grid-cells': 'Each cell holds one of four characters. The start is *, food is #, an open cell is O and an obstacle is X. The grid has exactly one * cell.',
  'four-moves': 'A step moves up, down, left or right, never diagonally. Every step costs one, so the number of steps is the distance.',
  'obstacles': 'The search may not enter an X cell. Obstacles are walls for every route, so a route must go around them.',
  'nearest-food': 'The grid may hold several food cells. The answer is the smallest distance to any reachable one, not the distance to the last one found.',
  'no-food-rule': 'If no food can be reached from the start, the answer is -1. Food behind obstacles does not count.',
  'intuition-rings': 'Picture a flood that spreads from the start one step at a time. Each ring of cells is exactly one step farther than the ring before it. The first ring that touches food gives the answer.',
  'intuition-queue': 'A first-in, first-out queue keeps those rings in order. Cells added later are never closer than cells added earlier. Taking from the front therefore never skips a shorter route.',
  'intuition-first-food': 'Stop when the first food cell is taken from the queue. Any food found later sits in a later ring, so it cannot be nearer. This is why the search can end early.',
  'alt-depth-first': 'Depth-first search follows one path as far as it goes before trying others. It finds some route to food, but that route need not be the shortest one.',
  'alt-relaxation': 'Repeated relaxation sweeps the grid and lowers a cell distance whenever a neighbour offers a shorter one. The final numbers are right, but many sweeps may be needed before they settle.',
  'alt-weighted': 'Dijkstra search keeps a priority queue ordered by distance. With every step costing one, that queue yields the same order a plain queue already gives, so the extra structure adds work for no gain.',
  'chosen-strategy': 'Use breadth-first search with a plain queue. Every step has the same cost, and the first food removed from the queue is the answer. Each cell is queued at most once, so the work grows with the grid size.',
}

const EDGE = {
  'edge-adjacent-food': () => {
    const { input, result } = edgeRun('adjacent-food')
    return `Food can sit right beside the start. For the grid ${input}, the food is one step away, so the answer is ${result}. No route can be shorter than one step, because the start itself is not food.`
  },
  'edge-enclosed-food': () => {
    const { input, result } = edgeRun('enclosed-food')
    return `Food can be walled in so that no open route reaches it. For the grid ${input}, the search never leaves the start pocket, so the answer is ${result}. The search does not stop early; it simply runs out of cells.`
  },
  'edge-single-corridor': () => {
    const { input, result } = edgeRun('single-corridor')
    return `Sometimes the only route is one winding corridor. For the grid ${input}, every step is forced, and the food is ${result} steps along the corridor. Each cell on the corridor joins the queue once, in turn.`
  },
}

// One beat per trace frame for the implementation scenes; the frame supplies the message, the note supplies the reason.
function frameBeats(scene, run) {
  if (!run) return []
  const steps = run.frames.filter(frame => frame.phase === scene.id)
  return steps.map(step => ({ title: scene.title, narration: `${step.message} ${PHASE_NOTE[step.phase]}`, step }))
}

// Returns the narrated beats for one scene. Edge and requirement scenes are text beats; implementation scenes come from frames.
export function getLearningSteps({ scene, run }) {
  if (IMPLEMENTATION.includes(scene.id)) {
    const beats = frameBeats(scene, run)
    if (beats.length) return beats
    return [{ title: scene.title, narration: 'No food cell is taken from the queue in this run, so this step does not run. The search ends when the queue empties, and the answer is -1.' }]
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id]() }]
  return [{ title: scene.title, narration: TEXT[scene.id] || scene.title }]
}
