// Scenes for the guided story. Every picture is drawn from a real trace frame of the same run
// the walkthrough uses, through the existing TrappingWaterScene (grid, water depth, frontier heap).
import TrappingWaterScene from './TrappingWaterScene'
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample maps. Used only when the learner's map never reaches a given kind of step.
const SAMPLE_MAP = '[[1,1,1,1],[1,9,9,1],[1,8,0,1],[1,1,1,1]]'

// Authored edge maps. Each one is tied to an edge scene and is not taken from any statement.
const EDGE_MAPS = {
  'edge-flat': '[[2,2,2],[2,2,2],[2,2,2]]',
  'edge-leak-lowest-wall': '[[3,3,3],[3,0,1],[3,3,3]]',
  'edge-no-interior': '[[4,1,4],[2,5,3]]',
}

const traceFor = text => buildTrace(parseInput(text))

// Each implementation scene shows one kind of frame: a step filter, the sentence that explains it, and the sample map used when the learner's run never has that step.
const IMPLEMENTATION_SCENES = {
  'impl-start': {
    test: frame => frame.phase === 'init',
    text: 'Start with an empty heap and no visited cells. Nothing has been pushed yet.',
    sample: SAMPLE_MAP,
  },
  'impl-seed': {
    test: frame => frame.phase === 'seed',
    text: 'Every border cell is marked visited and pushed at its own height. Water cannot sit on the border, so these are the first walls.',
    sample: SAMPLE_MAP,
  },
  'impl-pop': {
    test: frame => frame.phase === 'pop',
    text: 'Pop the lowest frontier cell. Water inside the walls cannot rise above this level, so this is where flooding is decided next.',
    sample: SAMPLE_MAP,
  },
  'impl-fill': {
    test: frame => frame.phase === 'fill',
    text: 'The unvisited neighbour is lower than the frontier level, so it holds water up to that level. The depth is added to the total.',
    sample: SAMPLE_MAP,
  },
  'impl-spill': {
    test: frame => frame.phase === 'spill',
    text: 'The unvisited neighbour is not lower than the frontier level, so it holds no water. Its own height becomes the new wall for later cells.',
    sample: SAMPLE_MAP,
  },
  'impl-skip': {
    test: frame => frame.phase === 'skip',
    text: 'This neighbour has already been visited, so it is not pushed again. The check moves on to the next direction.',
    sample: SAMPLE_MAP,
  },
  'impl-done': {
    test: frame => frame.phase === 'done',
    text: 'The heap is empty and every cell has been visited. The water held in all cells is the answer.',
    sample: SAMPLE_MAP,
  },
}

const STATIC_TEXT = {
  'input-output': 'The input is a grid of non-negative heights. The output is the total volume of rain water the cells can hold, counted over every cell.',
  'expected-answer': 'The answer adds up, over every cell, the gap between the water level there and the cell height. A cell that cannot hold water contributes nothing.',
  'req-water-level': 'Water in a cell can rise only as high as the lowest wall that would let it escape. That lowest wall sets the level for the whole basin, so the algorithm starts from the outside.',
  'req-border': 'A border cell has an open side, so water on it would simply run off. Border cells therefore set the first walls and cannot hold any water themselves.',
}

const EDGE_TEXT = {
  'edge-flat': 'Every cell has the same height, so no cell is lower than its wall. Nothing is held and the answer is 0.',
  'edge-leak-lowest-wall': 'The centre pit has a wall of height 1 on one side and 3 elsewhere. Water rises only to 1, the lowest wall, so the answer is 1 and not 3.',
  'edge-no-interior': 'With two rows there is no interior cell at all, because every cell touches the border. Nothing can be held, so the answer is 0.',
}

// Returns the beats for one scene. Each beat carries the frame to draw and the run that frame belongs to.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id

  const implementation = IMPLEMENTATION_SCENES[id]
  if (implementation) {
    let source = run
    let frames = run.frames.filter(implementation.test)
    if (!frames.length) {
      source = traceFor(implementation.sample)
      frames = source.frames.filter(implementation.test)
    }
    return frames.map(frame => ({ title: scene.title, narration: `${implementation.text} ${frame.message}`, frame, run: source }))
  }

  if (EDGE_TEXT[id]) {
    const sample = traceFor(EDGE_MAPS[id])
    return [{ title: scene.title, narration: EDGE_TEXT[id], frame: sample.frames[sample.frames.length - 1], run: sample }]
  }

  if (id === 'req-border') {
    const sample = traceFor(SAMPLE_MAP)
    return [{ title: scene.title, narration: STATIC_TEXT[id], frame: sample.frames.find(frame => frame.phase === 'seed'), run: sample }]
  }

  if (STATIC_TEXT[id]) {
    return [{ title: scene.title, narration: STATIC_TEXT[id], frame: run.frames[run.frames.length - 1], run }]
  }

  return []
}

// Draws the frame of the current beat. Static scenes use the final frame of the learner's own run.
export default function LearningScenes({ scene, run, beat }) {
  const source = beat?.run ?? run
  const frame = beat?.frame ?? source?.frames?.[source.frames.length - 1]
  const text = beat?.narration ?? STATIC_TEXT[scene.id] ?? EDGE_TEXT[scene.id] ?? scene.title
  if (!source || !frame) return <p>{text}</p>
  return <div className="learning-scene">
    <p>{text}</p>
    <TrappingWaterScene run={source} step={frame} />
  </div>
}
