// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// The interval table and pivot breakdown are the normal-view scene, reused one frame at a time.
import GuessNumberIiScene from './Problem375Scene'
import { buildTrace } from './algorithm'

// Each scene shows at most this many frames, so large inputs stay readable.
const FRAME_CAP = 12

// Used when the current input never reaches a phase (for example, n = 1 has no intervals to try).
const SAMPLE_N = 5

// One sentence per scene. Each beat adds the trace message, so every beat stays within two to four sentences.
export const SCENE_TEXT = {
  'gl-goal': 'The task is the least money that guarantees a win, whatever number was picked. The answer is built from smaller ranges, so every range is solved in turn.',
  'gl-one-number': 'With a single number there is nothing to guess, so the cost is zero. A range of two numbers already needs one guess that may be wrong.',
  'gl-start': 'Every interval with one number or none starts with a cost of zero.',
  'gl-interval-order': 'Intervals are visited shortest first, so every smaller answer is ready before a longer one needs it.',
  'gl-try-guess': 'Each guess costs its own value plus the more expensive side that is left to search.',
  'gl-keep-better': 'A guess replaces the best one only when its worst-case cost is smaller.',
  'gl-store': 'The best cost for the interval is written into the table for later use.',
  'gl-finish': 'The answer for the whole range is the entry for [1, n].',
}

// Which trace phase each scene draws. Scenes without a phase are text plus a result.
export const PHASE_BY_SCENE = {
  'gl-start': 'init',
  'gl-interval-order': 'new_interval',
  'gl-try-guess': 'try_pivot',
  'gl-keep-better': 'better',
  'gl-store': 'commit',
  'gl-finish': 'done',
}

// The frames for a phase in one run. Falls back to a fixed sample run when the input never reaches the phase.
function sourceFor(run, phase) {
  const own = run.frames.filter(frame => frame.phase === phase)
  if (own.length) return { source: run, frames: own }
  const sample = buildTrace(SAMPLE_N)
  return { source: sample, frames: sample.frames.filter(frame => frame.phase === phase) }
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  const phase = PHASE_BY_SCENE[scene.id]
  if (!phase) return [{ title: scene.title, narration: text }]
  const { frames } = sourceFor(run, phase)
  if (!frames.length) return [{ title: scene.title, narration: `${text} This step does not run for the current input.` }]
  return frames.slice(0, FRAME_CAP).map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const cellStyle = { width: 26, textAlign: 'center', fontFamily: 'monospace', fontSize: 11, border: '1px solid var(--border)', borderRadius: 4, padding: '2px 0' }

// Two small tables show that dp[1][1] = 0 and dp[1][2] = 1, using the same trace the walkthrough runs.
function EdgeExamples() {
  const one = buildTrace(1).result
  const two = buildTrace(2).result
  return <section aria-label="Small inputs">
    <p>Input n = 1: answer <output>{one}</output>. Input n = 2: guessing 1 first costs 1 when the number is 2, so the answer is <output>{two}</output>.</p>
    <div style={{ display: 'flex', gap: 6 }}>
      <span style={{ ...cellStyle, background: 'var(--surface)' }}>[1,1] = {one}</span>
      <span style={{ ...cellStyle, background: 'var(--surface)' }}>[1,2] = {two}</span>
    </div>
  </section>
}

// Frames for one phase. Each frame is drawn by the normal-view interval table and pivot breakdown.
function PhaseFrames({ run, phase }) {
  const { source, frames } = sourceFor(run, phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.slice(0, FRAME_CAP).map((frame, index) => <li key={index}>
    <p>{frame.message}</p>
    <GuessNumberIiScene run={source} step={frame} />
  </li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const text = SCENE_TEXT[id] ?? scene.title

  if (id === 'gl-goal') return <>
    <p>{text}</p>
    <p>Answer for n = {run.input}: <output>{run.result}</output></p>
  </>

  if (id === 'gl-one-number') return <>
    <p>{text}</p>
    <EdgeExamples />
  </>

  if (PHASE_BY_SCENE[id]) return <>
    <p>{text}</p>
    <PhaseFrames run={run} phase={PHASE_BY_SCENE[id]} />
  </>

  return <p>{text}</p>
}
