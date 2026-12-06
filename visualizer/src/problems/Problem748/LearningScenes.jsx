// Guided-story scenes for Problem 748 (shortest completing word).
// Every pictured beat is a real frame from buildTrace: the plate tally, each word's letter
// counts, the per-letter coverage check and the best-so-far update all match the solver.
import { buildTrace } from './algorithm.js'

// Concept scenes that explain the idea before any frame is shown (independently written).
const TEXT = {
  problem: 'A licence plate mixes letters, digits and spaces. Among a list of lowercase words, we want the shortest one that contains every plate letter at least as many times as it appears on the plate. Case on the plate does not matter, and digits and spaces are ignored.',
  'input-output': 'Input: the plate string and a list of lowercase words. Output: the shortest word that covers the plate letters; when several share that length, the one listed first.',
  requirements: 'Only letters of the plate count, compared without case. Repeated plate letters must be matched by repeats in the word. A word may hold extra letters freely. Ties on length go to the earliest word.',
  intuition: 'Reason first: covering is purely about counts, not positions. Once the plate is reduced to a small tally of letters, each word can be judged by tallying its own letters and comparing letter by letter.',
  alternatives: 'One could cross off plate letters inside a copy of each word, searching for each letter in turn. That works but repeats scans of the word. Building one tally per word and comparing counts does the same job in a single pass over the word.',
  'chosen-strategy': 'Tally the plate once. Walk the words in order: tally the word, check every needed letter has enough copies, and if it does and it is strictly shorter than the best so far, it becomes the new best.',
}

// Authored edge inputs (independently written). Each expected answer is checked against the solver.
const EDGE_CASES = {
  repeat: { input: { licensePlate: 'Mm 4', words: ['mix', 'memo', 'mum'] }, answer: 'mum', note: 'The plate needs two copies of m. "mix" has only one, so it fails. "memo" has two and becomes the first best. "mum" also has two and is shorter, so it takes over.' },
  tie: { input: { licensePlate: 'R7 t', words: ['tree', 'rat', 'art', 'tar'] }, answer: 'rat', note: 'Three words of length three all cover r and t. Only a strictly shorter word can replace the best, so the first of them, "rat", is kept.' },
  digits: { input: { licensePlate: '9 Q 9', words: ['quiz', 'aqua', 'q'] }, answer: 'q', note: 'Digits and spaces contribute nothing, so the plate only asks for a single q. The one-letter word "q" wins.' },
}

function edgeKey(id) {
  if (!id.startsWith('edge')) return null
  if (/repeat|duplicate|count|multi/.test(id)) return 'repeat'
  if (/tie|first|equal|same/.test(id)) return 'tie'
  if (/digit|space|case|ignore|upper|lower/.test(id)) return 'digits'
  return null
}

function phasesFor(id) {
  if (/^(start|setup|init)|tally|plate|begin/.test(id)) return ['start']
  if (/done|result|return|answer|finish/.test(id)) return ['done']
  if (/count/.test(id)) return ['count']
  if (/check|compare|cover/.test(id)) return ['check']
  if (/best|update|shortest/.test(id)) return ['best']
  return null
}

function narrate(frame, run) {
  const words = run.input.words
  if (frame.phase === 'start') return `${frame.why}`
  if (frame.phase === 'count') {
    const counts = (frame.have ?? []).map(([c, k]) => `${c}x${k}`).join(', ')
    return `${frame.why}${counts ? ` Tally: ${counts}.` : ''}`
  }
  if (frame.phase === 'best') {
    const cur = frame.best >= 0 ? words[frame.best] : 'none'
    return `${frame.why} Best so far: "${cur}".`
  }
  return frame.why
}

function frameBeats(frames, title, run) {
  return frames.map(frame => ({ title, narration: narrate(frame, run), frame }))
}

// Pure beat list. Frames always come from buildTrace: the current run or a checked authored edge input.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  const id = String(scene.id ?? scene)
  const title = scene.title ?? id
  if (TEXT[id]) return [{ title, narration: TEXT[id], frame: null }]
  const edge = edgeKey(id)
  if (edge) {
    const { input, answer, note } = EDGE_CASES[edge]
    const trace = buildTrace(input)
    if (trace.result !== answer) throw new Error(`Edge scene ${id} expects ${answer}, solver gives ${trace.result}`)
    return [{ title, narration: note, frame: null, run: trace }, ...frameBeats(trace.frames, title, trace).map(beat => ({ ...beat, run: trace }))]
  }
  if (!run || !Array.isArray(run.frames)) return []
  const phases = phasesFor(id)
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  return frameBeats(frames, title, run)
}

const cellBase = { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 8px', borderRadius: 6, border: '1px solid var(--border)' }
const tone = role => role === 'short' ? { background: 'var(--danger, #b91c1c)', color: '#fff' }
  : role === 'ok' ? { background: 'var(--success, #15803d)', color: '#fff' }
  : role === 'best' ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
  : role === 'active' ? { background: 'var(--surface2)', outline: '2px solid var(--primary)', fontWeight: 700 }
  : role === 'done' ? { background: 'var(--surface2)', opacity: 0.6 }
  : { background: 'var(--surface)' }
const row = { display: 'flex', gap: 6, flexWrap: 'wrap', justifyContent: 'center' }

// Needed plate letters side by side with how many of each the current word holds.
function CoverageTable({ frame }) {
  const have = Object.fromEntries(frame.have ?? [])
  const judged = frame.phase === 'check' || frame.phase === 'best'
  return <table aria-label="Plate letters against word letters" style={{ borderCollapse: 'separate', borderSpacing: 4, margin: '8px auto', fontFamily: 'monospace' }}>
    <tbody>
      <tr><th style={{ textAlign: 'right', paddingRight: 8 }}>letter</th>{frame.need.map(([c]) => <td key={c} style={{ ...cellBase, ...tone('') }}>{c}</td>)}</tr>
      <tr><th style={{ textAlign: 'right', paddingRight: 8 }}>plate needs</th>{frame.need.map(([c, k]) => <td key={c} style={{ ...cellBase, ...tone('') }}>{k}</td>)}</tr>
      {frame.have && <tr><th style={{ textAlign: 'right', paddingRight: 8 }}>"{frame.word}" has</th>{frame.need.map(([c, k]) => {
        const n = have[c] || 0
        return <td key={c} style={{ ...cellBase, ...tone(judged ? (n >= k ? 'ok' : 'short') : '') }}>{n}</td>
      })}</tr>}
    </tbody>
  </table>
}

export default function LearningScenes({ beat, run }) {
  const source = beat?.run ?? run
  if (!source) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  const words = source.input.words
  const roleOf = i => {
    if (!frame) return ''
    if (i === frame.best && (frame.phase === 'best' || frame.phase === 'done')) return 'best'
    if (i === frame.index && frame.phase !== 'done' && frame.phase !== 'start') return frame.phase === 'check' ? (frame.complete ? 'ok' : 'short') : 'active'
    if (i === frame.best) return 'best'
    if (i < frame.index) return 'done'
    return ''
  }
  return <>
    {beat?.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <p>Plate: <code>{source.input.licensePlate}</code></p>
    {frame && <CoverageTable frame={frame} />}
    <div aria-label="Words in order" style={row}>
      {words.map((w, i) => <span key={i} style={{ ...cellBase, ...tone(roleOf(i)) }} title={`word ${i}, length ${w.length}`}>{w}<small style={{ marginLeft: 4, opacity: 0.75 }}>{w.length}</small></span>)}
    </div>
    {frame?.compare && <p role="status">
      {frame.compare.left.label} <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>: {frame.compare.verdict}
    </p>}
    {frame && <output aria-label="Best word">Best so far: {frame.best >= 0 ? `"${words[frame.best]}" (length ${words[frame.best].length})` : 'none yet'}</output>}
    {beat?.narration && <p>{beat.narration}</p>}
  </>
}
