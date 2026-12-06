// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses,
// so the array shown always matches the code line that the narration describes.
import MaxSubarrayScene from './MaxSubarrayScene'
import { buildTrace, parseInput } from './algorithm'

// The scene ids a story stage can list. The title is shown in the scene navigation.
export const SCENES = [
  { id: 'input-output', title: 'Input and answer' },
  { id: 'req-contiguous', title: 'Contiguous segment only' },
  { id: 'start-best', title: 'Start with the first value' },
  { id: 'read-value', title: 'Read the next value' },
  { id: 'check-negative', title: 'Check the running sum' },
  { id: 'restart-segment', title: 'Restart after a negative sum' },
  { id: 'extend-segment', title: 'Extend a non-negative sum' },
  { id: 'add-value', title: 'Add the value' },
  { id: 'update-best', title: 'Update the best sum' },
  { id: 'keep-best', title: 'Keep the best sum' },
  { id: 'all-negative', title: 'All values negative' },
  { id: 'done', title: 'Return the best sum' },
]

// Own sample inputs, used only when the current run never reaches a frame a scene needs.
const SAMPLES = {
  restart: [2, -5, 3],
  improve: [3, -1, 4],
  allNegative: [-3, -1, -2],
}

const sampleRun = nums => buildTrace(parseInput(JSON.stringify(nums)))

// Frame test for each frame-driven scene.
const MATCHES = {
  'start-best': frame => frame.phase === 'init',
  'read-value': frame => frame.phase === 'loop',
  'check-negative': frame => frame.phase === 'check_cur',
  'restart-segment': frame => frame.phase === 'reset_cur',
  'extend-segment': frame => frame.phase === 'keep_cur',
  'add-value': frame => frame.phase === 'add',
  'update-best': frame => frame.phase === 'update_max' && frame.decision === 'improved',
  'keep-best': frame => frame.phase === 'update_max' && frame.decision === 'kept',
  done: frame => frame.phase === 'done',
}

// Sample run that a scene falls back to when the current run never reaches its frame.
const FALLBACK = {
  'restart-segment': () => SAMPLES.restart,
  'check-negative': () => SAMPLES.restart,
  'update-best': () => SAMPLES.improve,
  'all-negative': () => SAMPLES.allNegative,
}

const SCENE_TEXT = {
  'input-output': 'The input is a non-empty array of integers. The output is one number: the largest sum of a contiguous, non-empty segment of that array.',
  'req-contiguous': 'Only neighbouring values can form a segment. Values can be skipped only by starting or ending the segment elsewhere, never by jumping over a value inside it.',
  'all-negative': 'When every value is negative, the best segment is the single largest value, because adding more values only lowers the sum. The best sum starts at nums[0] and is never replaced by zero.',
}

// Gives one beat per matching frame. A beat carries the run it came from, so the scene draws the same data it narrates.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'all-negative') return [{ title: scene.title, narration: SCENE_TEXT[scene.id], run: sampleRun(SAMPLES.allNegative) }]
  if (SCENE_TEXT[scene.id]) return [{ title: scene.title, narration: SCENE_TEXT[scene.id], run }]
  const matches = MATCHES[scene.id]
  if (!matches) return []
  const own = run.frames.filter(matches)
  if (own.length) return own.map(frame => ({ title: scene.title, narration: frame.why, frame, run }))
  const fallbackNums = FALLBACK[scene.id]?.()
  if (!fallbackNums) return []
  const sample = sampleRun(fallbackNums)
  return sample.frames.filter(matches).map(frame => ({ title: scene.title, narration: frame.why, frame, run: sample }))
}

// Shows the final best segment on the array, with the answer.
function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <MaxSubarrayScene run={run} step={last} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

// Shows one frame of the trace, with its code-matched explanation and comparison.
function FrameView({ run, frame }) {
  return <>
    <MaxSubarrayScene run={run} step={frame} />
    <p>{frame.why}</p>
    {frame.compare && <p>
      {frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {String(frame.compare.right.value)}: {frame.compare.verdict}
    </p>}
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const activeRun = beat?.run ?? run
  if (!activeRun) return null
  const id = scene.id

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={activeRun} />
  </>

  if (SCENE_TEXT[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={activeRun} />
  </>

  if (beat?.frame) return <div className="guided-learning__scene-body" aria-label={scene.title}>
    <FrameView run={activeRun} frame={beat.frame} />
  </div>

  return <p>{scene.title}</p>
}
