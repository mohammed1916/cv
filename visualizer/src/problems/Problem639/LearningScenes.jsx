// Scenes for the guided story. Pictures and beats are drawn from the same trace the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const DEFAULT_INPUT = '"2*3"'

// Each beat keeps one trace frame, so the picture always matches the code step it narrates.
const TEXT = {
  'problem-goal': [
    'You are given a string of digits and asterisks, and each asterisk can stand for any digit from one to nine.',
    'Count the ways the whole string can be read as letters, where 1 to 26 map to A to Z.',
    'The answer can be large, so it is reported modulo 1000000007.',
  ],
  'intuition-last-piece': [
    'Reason first: look at the last character of a prefix. It either closes a one-character letter by itself, or it closes a two-character letter with the character before it.',
    'Both readings lead to a shorter prefix that has already been counted.',
    'So each prefix count is a sum of two earlier counts, weighted by how many ways the last piece can be read.',
  ],
  'intuition-star-weights': [
    'Reason first: a plain digit has one reading, except zero, which has none alone.',
    'An asterisk has nine single readings, and a pair with an asterisk has several readings depending on the other symbol.',
    'Two asterisks together form a pair in fifteen ways, so the pair weight must be read from both symbols.',
  ],
  'alt-expand-stars': [
    'Expanding every asterisk into digits one to nine gives a concrete string, and each concrete string can be counted directly.',
    'This is exact, but the number of expansions grows nine times with each asterisk, so it is far too slow.',
    'The dynamic programme gives the same total while reading each position once.',
  ],
  'selection-chosen': [
    'The chosen approach walks left to right once, keeping the counts for the two most recent prefixes.',
    'Each step costs a few multiplications and one modulo, so the time is linear in the length.',
    'Only two numbers are kept between steps, so the extra space is constant.',
  ],
  'edge-leading-zero': [
    'A leading zero prevents every decoding, because no letter starts with zero.',
    'The first character contributes zero ways, so the empty prefix has nothing to extend into a non-empty prefix.',
    'For the input "0" the answer is 0, and the same holds for any string that starts with zero.',
  ],
  'edge-wildcard-after-three': [
    'A digit three followed by an asterisk has no pair reading, because the two-digit values 30 to 39 are not letters.',
    'So the pair weight is zero there, and the count for that position comes only from the one-character reading of the star.',
    'The trace shows this as a zero pair weight at the position where the star follows the three.',
  ],
}

const PHASE_OF_SCENE = { 'impl-setup': 'start', 'impl-recurrence': 'extend', 'impl-done': 'done', 'impl-start': 'start', 'impl-extend': 'extend', 'impl-answer': 'done' }
const PHASE_NOTE = {
  start: 'The empty prefix starts the table with one way, so the next prefix can be built from it.',
  extend: 'The count for this prefix combines the one-character reading with the two-character reading, each multiplied by the count it extends.',
  done: 'The last prefix is the whole string, so its count is the answer.',
}

// Chooses the trace frames a scene should show. Unknown scene ids fall back to the phase in their name.
function phaseFor(sceneId) {
  if (PHASE_OF_SCENE[sceneId]) return PHASE_OF_SCENE[sceneId]
  if (/start|setup|empty/i.test(sceneId)) return 'start'
  if (/done|answer|final|result/i.test(sceneId)) return 'done'
  if (/extend|step|recur|update|inspect|impl/i.test(sceneId)) return 'extend'
  return null
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (TEXT[scene.id]) return [{ title: scene.title, narration: TEXT[scene.id].join(' ') }]
  const phase = phaseFor(scene.id)
  if (!phase) return [{ title: scene.title, narration: `${scene.title}.` }]
  if (!run) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This input has no prefix that needs this step, so the scene is skipped.' }]
  }
  return frames.map(frame => ({ title: scene.title, narration: `${frame.message} ${PHASE_NOTE[phase]}`, frame }))
}

function Strip({ chars, ways, activeIndex = null, related = [] }) {
  return <div role="img" aria-label="Characters and prefix counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {ways.map((count, k) => {
      const active = k === activeIndex
      const used = related.includes(k)
      return <div key={k} style={{ minWidth: 52, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: active ? '2px solid var(--accent, #0891b2)' : '1px solid var(--border)', background: active ? 'color-mix(in srgb, var(--accent, #0891b2) 22%, var(--surface2))' : used ? 'color-mix(in srgb, var(--success) 30%, var(--surface2))' : 'var(--surface)' }}>
        <div>{k === 0 ? 'empty' : chars[k - 1]}</div>
        <small style={{ display: 'block', fontWeight: 700 }}>{count}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame
  if (!run && !frame) {
    if (!sceneRun) return <p>Enter valid input to see this scene.</p>
    return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  }
  const source = run ?? buildTrace(parseInput(DEFAULT_INPUT))
  const f = frame ?? source.frames.at(-1)
  const i = f.index
  const related = f.phase === 'extend' ? [i - 1, ...(i >= 2 ? [i - 2] : [])] : []
  return <>
    <p>Input: <code>{source.input}</code></p>
    <Strip chars={f.chars ?? [...source.input]} ways={f.ways.map(Number)} activeIndex={f.phase === 'start' ? 0 : i} related={related} />
    {f.phase === 'extend' && <p role="status">Prefix length {i}: one-character weight <strong>{f.one}</strong>, two-character weight <strong>{f.two}</strong>, count <strong>{f.ways[i]}</strong>.</p>}
    {f.phase === 'done' && <p role="status">Answer modulo 1000000007: <strong>{f.result}</strong>.</p>}
    {f.phase === 'start' && <p role="status">The empty prefix has one decoding.</p>}
    {f.why && <p>{f.why}</p>}
  </>
}
