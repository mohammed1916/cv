// Scene-to-frame mapping for the guided story. Pure JS (no JSX) so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching mazes. They are our own designs, not copied from any problem statement.
export const edgeExamples = {
  openBorder: { maze: ['..', '+.'], entrance: [0, 0] },
  lone: { maze: ['.'], entrance: [0, 0] },
  walled: { maze: ['+++', '+.+', '+++'], entrance: [1, 1] },
  fourExits: { maze: ['+.+', '...', '+.+'], entrance: [1, 1] },
  detour: { maze: ['+++.+', '+.+.+', '+...+', '+.+++', '+++++'], entrance: [2, 1] },
  diagonal: { maze: ['+++', '+.+', '++.'], entrance: [1, 1] },
}

// One requirement scene per edge case. Each names its example and the sentences that explain it.
const EDGE = {
  'edge-entrance-border': { example: 'openBorder', text: 'The entrance is the top-left corner, so it sits on the border. It does not count as an exit, even though it is a border cell.' },
  'edge-single-cell': { example: 'lone', text: 'The maze is one open cell, and that cell is the entrance. There is no other cell to walk to.' },
  'edge-walled-in': { example: 'walled', text: 'Every neighbour of the entrance is a wall. The search cannot leave its first cell, so no exit is reached.' },
  'edge-several-exits': { example: 'fourExits', text: 'Several border cells are exits at the same distance. The answer is that shared distance, whichever exit is found first.' },
  'edge-wall-detour': { example: 'detour', text: 'The only route to the exit bends around walls. The answer counts every step of the bent path, not the straight-line gap.' },
  'edge-dead-end': { example: 'detour', text: 'The cells above and below the entrance are dead ends. The search visits them, finds no border cell there, and keeps going along the real route.' },
  'edge-diagonal': { example: 'diagonal', text: 'The exit touches the entrance only diagonally. Moves go up, down, left or right, so the diagonal cell is never a neighbour.' },
  'edge-border-walls': { example: 'openBorder', text: 'The bottom-left cell is a wall on the border. Walls are never entered, so they cannot be exits, and the open border cell next to the entrance is used instead.' },
}

const TEXT = {
  'input-output': 'The input is a maze of up to 8 rows and 8 columns. Each cell is a . for empty or a + for a wall, and the entrance gives the starting cell. The output is the fewest steps to an exit, or -1 when no exit can be reached.',
  'exit-rule': 'An exit is an empty cell on the first or last row, or on the first or last column. The entrance is never counted, even when it is on the border.',
  'wavefront': 'Starting from the entrance, every cell one step away is reached first, then every cell two steps away, and so on. The reached cells form a growing ring of equal distance. The first border cell inside that ring is the nearest exit.',
  'queue-order': 'A queue hands out cells first in, first out, so cells are processed in nondecreasing distance. Each cell added to the back is one step farther than the cell that found it. This is why the first exit found is the closest one.',
  'border-check': 'An exit is recognised at the moment a cell is discovered, not when it is later removed from the queue. Because discovery follows distance order, no later discovery can be closer, so the search can stop there.',
  'depth-first': 'Depth-first search follows one path as far as it can go before backing up. The first exit it finds may sit at the end of a long winding path, so it does not give the fewest steps.',
  'relax-all': 'Repeatedly updating every cell from its neighbours eventually gives correct distances. It is correct but does more work, because the whole grid is rescanned until nothing changes.',
  'check-all-exits': 'Measure the distance of every reachable cell first, then take the smallest distance among the border cells other than the entrance. It is correct, but it measures cells that the answer never needs.',
  'chosen-strategy': 'Breadth-first search from the entrance is chosen. Each cell is queued at most once, so the work is proportional to the number of cells, and the first border cell found is the answer.',
}

const SCENE_TITLES = { expand: 'Expand the wavefront', done: 'Return the answer' }

// Each edge case's answer comes from running the real trace on its authored example.
export function edgeRun(sceneId) {
  const spec = EDGE[sceneId]
  return spec ? buildTrace(edgeExamples[spec.example]) : null
}

function sentences(text) {
  return text.split(/(?<=[.!?])\s+/).filter(Boolean).length
}

function frameNarration(frame) {
  if (frame.phase === 'done') {
    return `${frame.message} ${frame.result >= 0 ? 'The first border cell reached is the closest exit, because cells are reached in order of distance.' : 'The queue emptied before any border cell was reached, so no exit exists.'}`
  }
  if (frame.neighbour === null) {
    return `${frame.message} Its four neighbours are checked next, and walls, out-of-range cells and cells already measured are skipped.`
  }
  const [nr, nc] = frame.neighbour
  const border = nr === 0 || nc === 0 || frame.dist.length - 1 === nr || frame.dist[0].length - 1 === nc
  if (border) {
    return `${frame.message} Cells are discovered in order of distance, so no later cell can be closer, and the search stops here.`
  }
  return `${frame.message} It joins the back of the queue, so it is expanded after the cells already waiting.`
}

// One beat per frame for the implementation scenes (phase 'expand' or 'done'); a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  if (scene.id === 'expand' || scene.id === 'done') {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === scene.id)
      .map(frame => ({ title: SCENE_TITLES[scene.id], narration: frameNarration(frame), step: frame }))
  }
  if (EDGE[scene.id]) {
    const { text } = EDGE[scene.id]
    const answer = edgeRun(scene.id).result
    return [{ title: scene.title, narration: `${text} Answer for this example: ${answer}.` }]
  }
  if (scene.id === 'expected-answer') {
    const answer = run ? run.result : null
    return [{ title: scene.title, narration: answer === null ? 'The answer is the fewest steps to an exit, or -1.' : `For this maze, the answer is ${answer}.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}

export { sentences }
