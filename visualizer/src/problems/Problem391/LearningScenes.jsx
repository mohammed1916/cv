// Guided-learning scenes for Problem 391. Each picture is a real frame from the solver's trace, drawn by RectangleCoverScene.
// When the input never reaches a step (for example, corners above the visual limit), the scene uses a labelled sample input.
import RectangleCoverScene from './RectangleCoverScene'
import { buildTrace, parseInput } from './algorithm'

// Authored sample inputs, written for this site. None comes from the problem statement.
const COVER = '[[0,0,2,2],[2,0,4,2],[0,2,2,4],[2,2,4,4]]'
const TOO_MUCH_AREA = '[[0,0,2,2],[2,0,4,2],[0,2,4,3],[0,3,1,4]]'
const EXTRA_CORNERS = '[[0,0,3,2],[2,0,4,1]]'

const traceFor = input => {
  const rectangles = parseInput(input)
  return { input: rectangles, ...buildTrace(rectangles) }
}

// Scene order follows the code: input and bounds, the area sum, the corner toggles, then the two checks.
export const SCENES = [
  { id: 'input-output', title: 'Input and output' },
  { id: 'req-bounding-box', title: 'Bounding box' },
  { id: 'impl-area', title: 'Add tile areas' },
  { id: 'impl-corner-add', title: 'A corner is added' },
  { id: 'impl-corner-cancel', title: 'A shared corner cancels' },
  { id: 'check-area', title: 'Compare areas' },
  { id: 'check-corners', title: 'Compare corners' },
  { id: 'expected-answer', title: 'Result' },
]

export const SCENE_TEXT = {
  'input-output': 'The input is a list of rectangles, each given as [x1, y1, x2, y2] with its lower-left and upper-right corners. The answer is true only when the rectangles tile one rectangular region exactly, with no gap and no overlap. An empty list gives false.',
  'req-bounding-box': 'The smallest box that holds every rectangle is the target region. Its edges come from the smallest x, the smallest y, the largest x and the largest y among the tiles. Every tile must fit inside this box, and the tiles must fill it.',
  'impl-area': 'Each tile adds its width times its height to a running total. If the tiles fill the box exactly, this total equals the box area. The total is compared only after every tile has been added.',
  'impl-corner-add': 'Each tile has four corners, and each corner is toggled in a set. A corner that is not yet in the set is added. A corner seen for the first time may be an outer corner of the whole region.',
  'impl-corner-cancel': 'A corner already in the set is removed, because a second tile shares it. An interior corner is shared by exactly two tiles, so it always cancels. Only the four outer corners of the box can survive.',
  'check-area': 'The running total is compared with the box area. A mismatch means a gap or an overlap, so the answer is false at once. A match passes this test and moves on to the corners.',
  'check-corners': 'After every toggle, the set must hold exactly the four corners of the box. An extra corner means an interior point was not cancelled, which signals a gap or an overlap. The area test alone cannot catch this case.',
  'expected-answer': 'The answer is true only when both tests pass. The tiles are read in one pass, and each corner is checked once in the set. The verdict for the current input is shown with the picture.',
}

// Finds the frame for a scene in the current run. Falls back to a labelled sample run when the run never reaches it.
function locate(run, id) {
  const first = test => run.frames.find(test)
  const sample = (input, test) => {
    const sampleRun = traceFor(input)
    return { run: sampleRun, step: sampleRun.frames.find(test), sampled: true }
  }
  switch (id) {
    case 'input-output':
    case 'expected-answer':
      return { run, step: run.frames[run.frames.length - 1], sampled: false }
    case 'req-bounding-box': {
      const step = first(f => f.phase === 'bounds')
      return step ? { run, step, sampled: false } : sample(COVER, f => f.phase === 'bounds')
    }
    case 'impl-area': {
      const step = first(f => f.phase === 'area')
      return step ? { run, step, sampled: false } : sample(COVER, f => f.phase === 'area')
    }
    case 'impl-corner-add': {
      const step = first(f => f.phase === 'corner' && f.added === true)
      return step ? { run, step, sampled: false } : sample(COVER, f => f.phase === 'corner' && f.added === true)
    }
    case 'impl-corner-cancel': {
      const step = first(f => f.phase === 'corner' && f.added === false)
      return step ? { run, step, sampled: false } : sample(COVER, f => f.phase === 'corner' && f.added === false)
    }
    case 'check-area': {
      const step = first(f => f.compare?.left.label === 'Total tile area')
      return step ? { run, step, sampled: false } : sample(TOO_MUCH_AREA, f => f.compare?.left.label === 'Total tile area')
    }
    case 'check-corners': {
      const step = first(f => f.compare?.left.label === 'Corners left')
      return step ? { run, step, sampled: false } : sample(EXTRA_CORNERS, f => f.compare?.left.label === 'Corners left')
    }
    default:
      return { run, step: run.frames[run.frames.length - 1], sampled: false }
  }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const { step } = locate(run, scene.id)
  return [{ title: scene.title, narration: text, frame: step }]
}

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const text = SCENE_TEXT[scene.id] ?? scene.title
  const { run: shown, step, sampled } = locate(run, scene.id)
  if (!step) return <p>{text}</p>
  return <>
    <p>{text}</p>
    {sampled && <p><em>This step is not reached by the current input, so the picture uses a labelled sample input.</em></p>}
    <RectangleCoverScene run={shown} step={step} />
  </>
}
