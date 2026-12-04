// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.
import { buildTrace } from './algorithm.js'

// Authored teaching inputs for the edge-case scenes. They are written for this visualizer, not copied from any problem statement.
export const edgeExamples = {
  allBlack: { floor: '000', numCarpets: 1, carpetLen: 1 },
  fullCarpet: { floor: '10101', numCarpets: 1, carpetLen: 5 },
  noCarpets: { floor: '1011', numCarpets: 0, carpetLen: 2 },
  singleWhite: { floor: '1', numCarpets: 1, carpetLen: 1 },
  overlap: { floor: '10111', numCarpets: 2, carpetLen: 3 },
  spareCarpets: { floor: '0100', numCarpets: 3, carpetLen: 1 },
}

const answerFor = input => buildTrace(input).result

// Each implementation scene shows one phase of the trace.
const SCENE_PHASE = { 'init-table': 'start', 'fill-rows': 'row', 'read-result': 'done' }

const PHASE_WHY = {
  start: 'The table is built before any tile is read. Every empty prefix has zero visible white tiles, so the first row is all zeros.',
  row: 'Each cell asks one question: leave this tile bare, or finish a carpet on it. The cell keeps whichever leaves fewer white tiles visible.',
  done: 'The last cell covers the whole floor with at most the allowed number of carpets. Its value is the answer.',
}

const TEXT = {
  'input-output': 'The input is a floor of 0 and 1 tiles, where 1 is a white tile, plus a number of carpets and a fixed carpet length. The output is the fewest white tiles that stay visible after the carpets are placed.',
  'expected-answer': 'The answer is a single count of visible white tiles. The implementation scenes build the same table that produces this count.',
  'coverage-rule': 'A carpet hides every tile under it, and only white tiles count against you. Every carpet has the same fixed length, and carpets may cover tiles that another carpet already covers.',
  'tile-choice': 'Look at the last tile of any prefix of the floor. Either it stays bare and shows its colour, or a carpet ends exactly on it. These two choices cover every possibility for that tile.',
  'carpet-jump': 'If a carpet ends on tile i, it starts at tile i minus the carpet length. The best cost for the prefix before that start is already in the table, so no carpet position needs to be stored.',
  'overlap-allowed': 'Carpets may overlap, so a carpet can start at any position where it fits. Overlap only wastes some coverage, so the table never needs to forbid it.',
  'try-placements': 'One direct method tries every set of carpet starts and counts the white tiles left uncovered. It is correct, but the number of sets grows quickly with the floor length and the carpet count.',
  'track-last-carpet': 'Another method remembers where the most recent carpet ended and extends from there. That works, but each state carries an extra position and tries many possible next starts.',
  'prefix-dp': 'A table over prefixes of the floor and the number of carpets used so far needs no carpet positions. Each cell is one small decision, so the work is about the number of tiles times the number of carpets.',
  'chosen-strategy': 'The prefix table is the chosen method because each cell is a constant amount of work. The implementation scenes follow exactly this table.',
}

const EDGE = {
  'edge-all-black': () => `With the floor ${edgeExamples.allBlack.floor} there is no white tile at all. Covering nothing costs nothing, so the answer is ${answerFor(edgeExamples.allBlack)}.`,
  'edge-full-carpet': () => `A carpet as long as the floor covers every tile. In ${edgeExamples.fullCarpet.floor} with one carpet, the answer is ${answerFor(edgeExamples.fullCarpet)}.`,
  'edge-no-carpets': () => `With no carpets, every white tile stays visible. The floor ${edgeExamples.noCarpets.floor} has three white tiles, so the answer is ${answerFor(edgeExamples.noCarpets)}.`,
  'edge-single-white': () => `A single white tile is covered by a single carpet. The answer is ${answerFor(edgeExamples.singleWhite)}.`,
  'edge-overlap': () => `Two carpets of length 3 must overlap on ${edgeExamples.overlap.floor}. The overlap is legal, and the answer is ${answerFor(edgeExamples.overlap)}.`,
  'edge-spare-carpets': () => `Three carpets are more than the one white tile needs. The extra carpets change nothing, and the answer is ${answerFor(edgeExamples.spareCarpets)}.`,
  'edge-long-carpet': () => 'A carpet longer than the floor cannot be placed at all. The input check rejects it before any step runs, so no table is built.',
  'edge-empty-floor': () => 'A floor needs at least one tile. The input check rejects an empty floor before any step runs, so there is nothing to cover.',
}

// One beat per trace frame for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phase = SCENE_PHASE[scene.id]
  if (phase) {
    if (!run) return []
    return run.frames
      .filter(frame => frame.phase === phase)
      .map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
  }
  if (EDGE[scene.id]) return [{ title: scene.title, narration: EDGE[scene.id]() }]
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
