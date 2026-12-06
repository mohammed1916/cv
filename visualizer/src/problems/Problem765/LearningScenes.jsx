// Guided-story scenes for Problem 765 (couples holding hands).
// Every pictured beat is a real frame from buildTrace: the seat row, the pair of seats being
// checked, the partner lookup and the swap (with the row before and after) all match the solver.
import { buildTrace } from './algorithm.js'

// Concept scenes that explain the idea before any frame is shown (independently written).
const TEXT = {
  problem: 'People numbered 0 upward sit in a row of seats. Persons 0 and 1 are a couple, so are 2 and 3, and so on. We may exchange any two seated people. We want the smallest number of exchanges after which every couple occupies a seat pair (seats 0-1, 2-3, ...).',
  'input-output': 'Input: an array where entry i is the person in seat i; its length is even and it holds each person exactly once. Output: the fewest swaps needed so each couple shares a seat pair.',
  requirements: 'Couples are fixed by numbering: a person p belongs with p ^ 1 (flip the lowest bit). A couple must sit in one of the aligned seat pairs, not just in any two adjacent seats. Any two people may be swapped, wherever they sit.',
  intuition: 'Reason first: look at seat pairs left to right. The person in the left seat of a pair already decides who must sit on the right. If the right seat is wrong, one swap fixes that pair for good, and it never needs to be touched again.',
  alternatives: 'One could model the couples as a graph: link the two couples that share each seat pair, and each connected cycle of k couples costs k - 1 swaps. Union find counts that directly. The greedy walk reaches the same total while showing each individual swap.',
  'chosen-strategy': 'Keep a position table so the partner of anyone can be found instantly. For each seat pair, compute the partner of the left person. If the right seat already holds them, move on; otherwise swap the right person with the partner and count one swap.',
}

// Authored edge inputs (independently written). Each expected answer is checked against the solver.
const EDGE_CASES = {
  settled: { input: [2, 3, 1, 0, 4, 5], answer: 0, note: 'Every seat pair already holds a couple (2 with 3, 1 with 0, 4 with 5), so every check falls through to continue and the count stays zero.' },
  cycle: { input: [0, 3, 4, 1, 2, 5], answer: 2, note: 'Three couples are tangled in one chain: each seat pair holds halves of two different couples. Fixing one pair hands the problem to the next, so three couples need only two swaps; the last pair falls into place by itself.' },
  single: { input: [1, 0], answer: 0, note: 'With one couple there is only one seat pair, and it necessarily holds both partners. No swap is ever needed.' },
}

function edgeKey(id) {
  if (!id.startsWith('edge')) return null
  if (/single|one-couple|two-seat|minimum|smallest/.test(id)) return 'single'
  if (/cycle|long|chain|tangle|component/.test(id)) return 'cycle'
  if (/already|settled|together|seated|sorted|zero/.test(id)) return 'settled'
  return null
}

function phasesFor(id) {
  if (/^(start|setup|init)|position|table|begin/.test(id)) return ['start']
  if (/done|result|return|answer|finish/.test(id)) return ['done']
  if (/together|skip|match|continue/.test(id)) return ['together']
  if (/swap|fix|update|move/.test(id)) return ['swap']
  if (/inspect|check|pair|partner|compare/.test(id)) return ['together', 'swap']
  return null
}

function narrate(frame) {
  if (frame.phase === 'swap') return `${frame.message} ${frame.why} Swaps so far: ${frame.swaps}.`
  if (frame.phase === 'together') return `${frame.message} ${frame.why}`
  return frame.why ? `${frame.message} ${frame.why}` : frame.message
}

function frameBeats(frames, title) {
  return frames.map(frame => ({ title, narration: narrate(frame), frame }))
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
    return [{ title, narration: note, frame: null, run: trace }, ...frameBeats(trace.frames, title).map(beat => ({ ...beat, run: trace }))]
  }
  if (!run || !Array.isArray(run.frames)) return []
  const phases = phasesFor(id)
  const frames = phases ? run.frames.filter(frame => phases.includes(frame.phase)) : run.frames
  return frameBeats(frames, title)
}

const cellBase = { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', border: '1px solid var(--border)', display: 'inline-grid', justifyItems: 'center' }
const tone = role => role === 'moved' ? { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
  : role === 'ok' ? { background: 'var(--success, #15803d)', color: '#fff' }
  : role === 'pair' ? { background: 'var(--surface2)', outline: '2px solid var(--primary)', fontWeight: 700 }
  : role === 'fixed' ? { background: 'var(--surface2)', opacity: 0.65 }
  : { background: 'var(--surface)' }

// The seat row grouped into seat pairs. Each cell shows seat index, person and couple number.
function SeatRow({ seats, roleAt, label }) {
  const pairs = []
  for (let i = 0; i < seats.length; i += 2) pairs.push(i)
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' }}>
    {pairs.map(i => <div key={i} style={{ display: 'flex', borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }} title={`seat pair ${i}-${i + 1}`}>
      {[i, i + 1].map(s => <span key={s} style={{ ...cellBase, ...tone(roleAt(s)) }}>
        <small>seat {s}</small>
        <strong>{seats[s]}</strong>
        <small>couple {seats[s] >> 1}</small>
      </span>)}
    </div>)}
  </div>
}

export default function LearningScenes({ beat, run }) {
  const source = beat?.run ?? run
  if (!source) return <p role="status">Enter valid input to see this scene.</p>
  const frame = beat?.frame
  const seats = frame?.seats ?? source.input
  const pairStart = frame?.pair ? frame.pair[0] : (frame?.phase === 'done' ? seats.length : 0)
  const roleAt = s => {
    if (!frame) return ''
    if (frame.phase === 'done') return 'ok'
    if (frame.swapped?.includes(s)) return 'moved'
    if (frame.pair && frame.pair.includes(s)) return frame.phase === 'together' ? 'ok' : 'pair'
    if (frame.pair && s < pairStart) return 'fixed'
    return ''
  }
  const beforeRole = s => (frame.pair.includes(s) ? 'pair' : s === frame.partnerSeat ? 'moved' : s < pairStart ? 'fixed' : '')
  return <>
    {beat?.run && <p><em>This scene uses a separate authored input so the case can be seen on its own.</em></p>}
    <p>Input row: <code>[{source.input.join(', ')}]</code></p>
    {frame?.phase === 'swap' && frame.before && <>
      <p><small>Before the swap (partner {frame.partner} waits in seat {frame.partnerSeat}):</small></p>
      <SeatRow seats={frame.before} roleAt={beforeRole} label="Seats before the swap" />
      <p><small>After the swap:</small></p>
    </>}
    <SeatRow seats={seats} roleAt={roleAt} label={frame?.phase === 'swap' ? 'Seats after the swap' : 'Seats'} />
    {frame?.compare && <p role="status">
      {frame.compare.left.label} <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>: {frame.compare.verdict}
    </p>}
    {frame && <output aria-label="Swap count">Swaps so far: {frame.swaps}{frame.phase === 'done' ? ` (answer ${frame.result})` : ''}</output>}
    {beat?.narration && <p>{beat.narration}</p>}
  </>
}
