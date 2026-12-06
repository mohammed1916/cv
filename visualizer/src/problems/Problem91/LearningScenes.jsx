// Guided-story scenes for Decode Ways. Every picture is drawn from frames of the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'
import DecodeWaysScene from './DecodeWaysScene'

// Narration for each scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a string of digits. The output is the number of ways to split it into codes that map 1 to A through 26 to Z. A string that begins with 0 has no valid split, so its answer is 0.',
  'leading-zero': 'No letter starts with the digit 0, so a string that begins with 0 cannot be decoded. The function returns 0 before it builds any table.',
  'base-cases': 'The empty prefix has exactly one decoding, so dp[0] = 1. The first digit decodes alone when it is not zero, so dp[1] = 1 as well. Every later entry is built from these two.',
  'read-window': 'For each prefix length i, the scan looks at two digit windows that end at position i: the last single digit and the last two digits together. Both windows are checked before the entry is decided.',
  'single-digit': 'A last digit that is not zero decodes as a letter by itself. Every decoding of the shorter prefix can then be extended by this digit, so dp[i] gains dp[i-1].',
  'pair-digits': 'The last two digits form a code when they are between 10 and 26. Every decoding of the prefix two steps back can be extended by this pair, so dp[i] gains dp[i-2].',
  'dead-end': 'A zero cannot stand alone, and when the pair ending here is not 10 to 26, no decoding reaches this position. The entry stays 0.',
  'result': 'After the last prefix is filled, dp[n] counts every decoding of the whole string. That value is the answer.',
}

// Phase each scene shows. The check and zero scenes fall back to an authored sample when the input never reaches them.
const SCENE_PHASE = {
  'leading-zero': 'check',
  'base-cases': 'init',
  'read-window': 'read',
  'single-digit': 'add_one',
  'pair-digits': 'add_two',
  'dead-end': 'zero',
  'result': 'done',
}

const SAMPLE_INPUT = {
  'leading-zero': '06',
  'dead-end': '1304',
}

// Returns the frames of one scene. If the run never reaches the phase, the authored sample run supplies the frames.
function framesFor(run, sceneId) {
  const phase = SCENE_PHASE[sceneId]
  if (!phase) return { run, frames: [] }
  const own = run?.frames?.filter(frame => frame.phase === phase) ?? []
  if (own.length) return { run, frames: own }
  const sample = buildTrace(parseInput(SAMPLE_INPUT[sceneId] ?? run?.input ?? '12'))
  return { run: sample, frames: sample.frames.filter(frame => frame.phase === phase) }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    return [{ title: scene.title, narration: SCENE_TEXT['input-output'] }]
  }
  if (!SCENE_PHASE[scene.id]) return []
  const { frames } = framesFor(run, scene.id)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

// The comparison the current frame makes, written out so the rule is visible next to the digits.
function Comparison({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} <output>{compare.left.value}</output> {compare.op} {compare.right.label} <output>{compare.right.value}</output>: {compare.verdict}
  </p>
}

function StepVisual({ run, frame }) {
  return <>
    <DecodeWaysScene run={run} step={frame} />
    <Comparison compare={frame.compare} />
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output' || id === 'expected-answer') {
    return <>
      <p>{SCENE_TEXT['input-output']}</p>
      {run && <p>Input: <output>{run.input}</output>. Answer: <output>{run.result}</output>.</p>}
    </>
  }

  if (id === 'result' && run) {
    const done = run.frames.at(-1)
    return <>
      <p>{SCENE_TEXT.result}</p>
      <StepVisual run={run} frame={done} />
    </>
  }

  const text = SCENE_TEXT[id]
  if (!text || !SCENE_PHASE[id]) return <p>{scene.title}</p>

  const { run: source, frames } = framesFor(run, id)
  if (!frames.length) return <p>{text}</p>
  return <>
    <p>{text}</p>
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <StepVisual run={source} frame={frame} />
    </li>)}</ol>
  </>
}
