// Guided-story scenes for Problem 277. Every picture is drawn from a trace frame of the same run the walkthrough uses,
// through the registered CelebrityScene (the knows matrix with this frame's oracle calls highlighted).
import { buildTrace } from './algorithm.js'
import CelebrityScene from './CelebrityScene'

// Own sample inputs, used when the current run never reaches a scene's frame.
const SAMPLE_CELEBRITY = [[0, 0, 1], [1, 0, 1], [0, 0, 0]]
const SAMPLE_NO_CELEBRITY = [[0, 1], [1, 0]]

// Each frame-driven scene shows the frames with one phase (or outcome). Scenes outside this table are text plus a picture.
const FRAME_SCENES = {
  'impl-start': { match: frame => frame.phase === 'init', sample: SAMPLE_CELEBRITY, text: 'Start with person 0 as the candidate. Nobody has been compared yet, so the first candidate is chosen without any question.' },
  'impl-ask-stays': { match: frame => frame.phase === 'compare', sample: SAMPLE_CELEBRITY, text: 'Ask knows(candidate, person). When the answer is false, the candidate does not know this person, so the candidate stays and the next person is compared.' },
  'impl-replace': { match: frame => frame.phase === 'replace', sample: SAMPLE_CELEBRITY, text: 'Ask knows(candidate, person). When the answer is true, the candidate knows someone and cannot be the celebrity, so this person becomes the candidate.' },
  'impl-verify': { match: frame => frame.phase === 'verify', sample: SAMPLE_CELEBRITY, text: 'Check the survivor against everyone else. The candidate must know nobody, and each other person must know the candidate. Both checks pass here, so the search continues.' },
  'impl-reject': { match: frame => frame.phase === 'done' && frame.output === -1, sample: SAMPLE_NO_CELEBRITY, text: 'One failed check is enough. If the candidate knows someone, or someone does not know the candidate, there is no celebrity and the answer is -1.' },
  'impl-answer': { match: frame => frame.phase === 'done' && frame.output !== null && frame.output !== -1, sample: SAMPLE_CELEBRITY, text: 'Every check passed, so the surviving candidate is the celebrity. Return that person.' },
}

const TEXT_SCENES = {
  'input-output': { text: 'The input is a square matrix of 0 and 1. Row a, column b tells whether a knows b. The output is the one celebrity index, or -1 when no celebrity exists.', sample: SAMPLE_CELEBRITY },
  'expected-answer': { text: 'A celebrity is known by everybody else and knows nobody. At most one such person can exist, so the answer is either that index or -1.', sample: SAMPLE_CELEBRITY },
  'req-directed-knows': { text: 'knows(a, b) is one-way. Knowing is not symmetric, so a check of knows(a, b) says nothing about knows(b, a). Both directions must be asked when verifying.', sample: SAMPLE_NO_CELEBRITY },
  'chosen-strategy': { text: 'Elimination uses one pass to find a single survivor, because each comparison removes one candidate. A second pass confirms the survivor, so the total is O(n) calls to knows.', sample: SAMPLE_CELEBRITY },
}

export const SCENE_IDS = [...Object.keys(TEXT_SCENES), ...Object.keys(FRAME_SCENES)]

function sampleRun(matrix) {
  return buildTrace(matrix)
}

// One beat per matching frame. A beat holds its frame so the picture and the narration describe the same moment.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frameScene = FRAME_SCENES[scene.id]
  if (frameScene) {
    const source = run.frames.some(frameScene.match) ? run : sampleRun(frameScene.sample)
    return source.frames.filter(frameScene.match).map(frame => ({
      title: scene.title,
      narration: `${frameScene.text} ${frame.message}`,
      frame,
      run: source,
    }))
  }
  const textScene = TEXT_SCENES[scene.id]
  return textScene ? [{ title: scene.title, narration: textScene.text }] : []
}

export default function LearningScenes({ scene, run, beat }) {
  const frameScene = FRAME_SCENES[scene.id]
  const textScene = TEXT_SCENES[scene.id]
  if (!frameScene && !textScene) return <p>{scene.title}</p>

  // A beat carries the run its frame came from, so the picture always matches the frame it shows.
  let shown = beat?.run
  if (!shown) {
    if (frameScene) shown = run.frames.some(frameScene.match) ? run : sampleRun(frameScene.sample)
    else shown = sampleRun(textScene.sample)
  }
  const step = beat?.frame ?? shown.frames.find(frameScene ? frameScene.match : () => true)

  return <>
    <p>{frameScene ? frameScene.text : textScene.text}</p>
    <CelebrityScene run={shown} step={step} />
  </>
}
