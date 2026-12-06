// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace } from './algorithm.js'

// A small sample used only when the current input never reaches a scene (for example, x below 2 never searches).
const SAMPLE_X = 10

// Narration written for this walkthrough. Each beat says what the code line does, then the picture shows it.
export const SCENE_TEXT = {
  'input-output': 'The input is one whole number x from 0 to 2147483647. The output is the floor of its square root: the largest whole number whose square is at most x.',
  'expected-answer': 'The answer is the largest integer r with r × r ≤ x. When x is a perfect square the answer is exact; otherwise it is the whole part of the true root.',
  'req-no-builtin': 'The problem forbids built-in power and root functions, so the root is found by searching. Squares of candidates are compared with x directly.',
  'edge-small': 'When x is 0 or 1, the root is x itself. The method returns at once without searching.',
  init: 'Start the search interval. The answer is at least 2 for x of 4 or more, and at most x // 2, so the interval is [2, x // 2].',
  'while-check': 'While left is at most right, at least one candidate remains and another midpoint is needed.',
  'calc-mid': 'The midpoint is left + (right - left) // 2. This form avoids overflow in fixed-width languages, and it halves the interval each time.',
  'calc-square': 'Square the midpoint and compare the result with x. The square is the only number the test uses.',
  found: 'The square equals x exactly, so the midpoint is the root and the method returns it.',
  'check-less': 'The square is below x. The midpoint fits, so the answer is the midpoint or larger. The lower bound moves up past the midpoint.',
  'check-greater': 'The square is above x. The midpoint is too big, and so is every larger candidate. The upper bound moves below the midpoint.',
  done: 'The interval is empty because left has passed right. The last valid upper bound is the largest candidate whose square fits, so it is the floor.',
}

const SCENE_FILTERS = {
  'edge-small': frame => frame.phase === 'early-return',
  init: frame => frame.phase === 'init',
  'while-check': frame => frame.phase === 'while-check',
  'calc-mid': frame => frame.phase === 'calc-mid',
  'calc-square': frame => frame.phase === 'calc-square',
  found: frame => frame.phase === 'found',
  'check-less': frame => frame.phase === 'check-less' || frame.phase === 'update-left',
  'check-greater': frame => frame.phase === 'check-greater' || frame.phase === 'update-right',
  done: frame => frame.phase === 'done',
}

// Uses the frames of the current run when they reach the scene. Otherwise uses the sample run and says so.
function framesFor(run, id) {
  const filter = SCENE_FILTERS[id]
  const own = run.frames.filter(filter)
  if (own.length) return { frames: own, x: run.input, sampled: false }
  const sample = buildTrace(SAMPLE_X)
  return { frames: sample.frames.filter(filter), x: SAMPLE_X, sampled: true }
}

// Plain-text steps for the walkthrough. Scenes that show frames give one step per frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const id = scene.id
  if (id === 'input-output' || id === 'expected-answer' || id === 'req-no-builtin') {
    return [{ title: scene.title, narration: SCENE_TEXT[id] }]
  }
  if (!SCENE_FILTERS[id]) return SCENE_TEXT[id] ? [{ title: scene.title, narration: SCENE_TEXT[id] }] : []
  const { frames } = framesFor(run, id)
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[id]} ${frame.why ?? ''}`.trim(), frame }))
}

const TRACK = { position: 'relative', height: 26, margin: '10px 0 22px', borderRadius: 6, background: 'var(--surface)', border: '1px solid var(--border)' }

const pct = (value, scale) => `${Math.min(100, Math.max(0, (value / scale) * 100))}%`

// The search interval drawn on a scale from 0 to the largest candidate. Shows left, right and, when given, the midpoint.
function IntervalBar({ scale, left, right, mid }) {
  const marks = [['left', left], ['right', right], ['mid', mid]].filter(([, value]) => value !== null && value !== undefined)
  return <div aria-label={`Interval ${left} to ${right}`} style={TRACK}>
    <div style={{ position: 'absolute', top: 0, bottom: 0, left: pct(left, scale), width: `calc(${pct(right, scale)} - ${pct(left, scale)})`, background: 'var(--primary)', opacity: 0.25, borderRadius: 6 }} />
    {marks.map(([label, value]) => <span key={label} style={{ position: 'absolute', top: -2, bottom: -2, left: pct(value, scale), borderLeft: `2px solid ${label === 'mid' ? 'var(--primary)' : 'var(--text)'}`, transform: 'translateX(-1px)' }}>
      <small style={{ position: 'absolute', top: 28, left: -10, whiteSpace: 'nowrap', fontFamily: 'monospace', fontWeight: label === 'mid' ? 700 : 400 }}>{label} {value}</small>
    </span>)}
  </div>
}

// The square of the midpoint beside x. The bars share one scale, so the longer bar is the larger number.
function SquareCompare({ mid, square, x }) {
  const scale = Math.max(square, x, 1)
  const bar = (label, value, primary) => <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
    <span style={{ width: 130, fontFamily: 'monospace' }}>{label}</span>
    <span style={{ height: 14, width: `${(value / scale) * 100}%`, minWidth: 2, background: primary ? 'var(--primary)' : 'var(--border)', borderRadius: 4 }} />
    <output style={{ fontFamily: 'monospace' }}>{value}</output>
  </div>
  return <figure aria-label={`${mid} squared compared with ${x}`} style={{ margin: '8px 0' }}>
    {bar(`${mid} × ${mid}`, square, true)}
    {bar('x', x, false)}
    <figcaption>{square === x ? 'Equal.' : square < x ? `${square} is below ${x}.` : `${square} is above ${x}.`}</figcaption>
  </figure>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (id === 'input-output' || id === 'expected-answer' || id === 'req-no-builtin') {
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Result for the current input: <output>{run.result}</output> (x = {String(run.input)})</p>
    </>
  }

  if (!SCENE_FILTERS[id]) return <p>{SCENE_TEXT[id] ?? scene.title}</p>

  const { frames, x, sampled } = framesFor(run, id)
  if (!frames.length) return <p>{SCENE_TEXT[id]}</p>
  const scale = Math.max(2, Math.floor(x / 2))

  return <>
    <p>{SCENE_TEXT[id]}</p>
    {sampled && <p><em>This input does not reach this step, so the picture uses x = {SAMPLE_X}.</em></p>}
    <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      {frame.left !== null && frame.left !== undefined && <IntervalBar scale={scale} left={frame.left} right={frame.right} mid={frame.mid} />}
      {frame.square !== null && frame.square !== undefined && frame.mid !== null && <SquareCompare mid={frame.mid} square={frame.square} x={x} />}
      {frame.done && frame.result !== null && <p>Result: <output>{frame.result}</output></p>}
    </li>)}</ol>
  </>
}
