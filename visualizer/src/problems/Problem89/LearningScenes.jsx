// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
import { buildTrace } from './algorithm.js'

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-mirror': frame => frame.phase === 'mirror',
  'impl-add': frame => frame.phase === 'add',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the list with the single code 0. It is already a valid Gray code, so the first round can begin from it.',
  'impl-mirror': 'Each round handles one more bit. The existing codes are copied in reverse order, so the first new code sits next to the last old code.',
  'impl-add': 'Copy one code, set the new bit on the copy, and append it. The copy differs from its source only in that bit.',
  'impl-done': 'Every round has run, so the list holds all 2 to the power n codes, and each neighbour differs by one bit.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a whole number n. The output is a list of all 2 to the power n codes, each made of n binary digits, that starts with 0 and where each neighbouring pair differs in exactly one bit.',
  'expected-answer': 'The answer is the full list in order. Every n-bit value appears exactly once, and each neighbour differs from the one before it by exactly one bit. The list below is the answer for the current input.',
  'req-one-bit': 'Two codes are a valid step when their bits differ in exactly one position. Comparing them with XOR leaves a single 1 bit for each valid pair, so counting the 1 bits in that result gives the check.',
  'req-start-zero': 'The sequence must begin with 0, and it does not need to end at any particular value. Starting from 0 gives the reflection method a fixed first code to build on.',
  'intuition-seam': 'The new half is built in reverse, so its first code is the last old code with the new bit set. The join between the two halves therefore differs only in that bit, and the reversal is what keeps the join valid.',
  'edge-zero-bits': 'With n equal to 0 there is only one code, 0, and it is already the whole answer. The round loop never runs.',
  'edge-one-bit': 'With one bit there are two codes, 0 and 1. The single round copies 0, sets the bit, and appends 1, giving the sequence 0, 1.',
  'alt-closed-form': 'A closed form gives the same list directly. The i-th code is i XOR (i shifted right by one). It is a useful check, but the reflection method builds the same list without a formula.',
  'chosen-strategy': 'The reflection method appends codes in rounds. Each round doubles the list, and each new code is produced once, so the work is proportional to the 2 to the power n output.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why ?? ''}`.trim(),
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const popcount = x => {
  let count = 0
  for (let v = x; v; v &= v - 1) count++
  return count
}

const LIST = { listStyle: 'none', padding: 0, margin: '8px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(170px, 1fr))', gap: 4 }
const ROW = { display: 'flex', gap: 8, alignItems: 'center', fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }
const ROW_NEW = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const BIT = { display: 'inline-block', minWidth: 14, textAlign: 'center', padding: '1px 2px', borderRadius: 3, background: 'var(--surface2, #f3f4f6)', color: 'var(--text)' }
const BIT_HOT = { background: '#fbbf24', color: '#111827', fontWeight: 700 }

// Binary digits of a code, padded to n digits. The bit at position `bit` (from the right) is highlighted.
function BitWord({ value, n, bit = -1 }) {
  const text = value.toString(2).padStart(Math.max(n, 1), '0')
  return <span aria-label={`${value} in binary ${text}`} style={{ display: 'inline-flex', gap: 2 }}>
    {[...text].map((digit, position) => {
      const hot = bit >= 0 && position === text.length - 1 - bit
      return <span key={position} style={{ ...BIT, ...(hot ? BIT_HOT : null) }}>{digit}</span>
    })}
  </span>
}

// A list of codes, each with its index, binary form and value. The fresh code (if any) is highlighted.
function CodeList({ codes, n, label, fresh = -1, bit = -1 }) {
  if (!codes.length) return <p><em>no codes yet</em></p>
  return <ol aria-label={label} style={LIST}>
    {codes.map((value, index) => <li key={index} style={{ ...ROW, ...(index === fresh ? ROW_NEW : null) }}>
      <span>{index}</span>
      <BitWord value={value} n={n} bit={index === fresh ? bit : -1} />
      <span>= {value}</span>
    </li>)}
  </ol>
}

// Two codes side by side, the XOR of their bits, and the count of differing bits.
function PairCheck({ a, b, n, label }) {
  const diff = a ^ b
  const count = popcount(diff)
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'auto 1fr', gap: 6, alignItems: 'center' }}>
      <span>first</span><BitWord value={a} n={n} />
      <span>second</span><BitWord value={b} n={n} />
      <span>XOR</span><BitWord value={diff} n={n} />
    </div>
    <figcaption>{count} bit{count === 1 ? '' : 's'} differ{count === 1 ? 's' : ''}: {count === 1 ? 'a valid step.' : 'not a valid step.'}</figcaption>
  </figure>
}

// The codes as a whole, with the answer for the current input.
function Outcome({ run }) {
  const n = run.input
  return <>
    <CodeList codes={run.result} n={n} label="Gray codes for the current input" />
    <p>n = {n} gives <output>{run.result.length}</output> codes.</p>
  </>
}

// Each neighbour pair, checked one by one. Shows at most the first 16 pairs so the list stays readable.
function NeighbourChecks({ run }) {
  const n = run.input
  const codes = run.result
  const shown = Math.min(codes.length - 1, 16)
  return <>
    <ol aria-label="Neighbour checks" style={{ margin: '8px 0', paddingLeft: 20 }}>
      {Array.from({ length: shown }, (_, k) => <li key={k}>
        <PairCheck a={codes[k]} b={codes[k + 1]} n={n} label={`Codes ${codes[k]} and ${codes[k + 1]}`} />
      </li>)}
    </ol>
    {codes.length - 1 > shown && <p>{codes.length - 1 - shown} more pairs follow the same pattern.</p>}
  </>
}

// The seam is where the two halves meet. Its two codes differ only in the newest bit.
function Seam({ run }) {
  const sample = run.result.length >= 2 ? run : buildTrace(2)
  const codes = sample.result
  const n = sample.input
  const half = codes.length / 2
  return <>
    <PairCheck a={codes[half - 1]} b={codes[half]} n={n} label="Seam between the two halves" />
    <p>The code {codes[half - 1]} is the last of the first half, and {codes[half]} is the first of the mirrored half. They differ only in the newest bit.</p>
  </>
}

// Each round doubles the list. Shows how many codes exist after every round.
function RoundSizes({ run }) {
  const rounds = run.frames.filter(frame => frame.phase === 'mirror')
  return <>
    <ol style={{ margin: '8px 0', paddingLeft: 20 }}>
      {rounds.map((frame, k) => <li key={k}>
        Round {k + 1}: {frame.result.length} codes before, then {frame.result.length * 2} after. Only the new half is written.
      </li>)}
    </ol>
    <p>Total codes written: <output>{run.result.length - 1}</output> new codes, plus the starting 0.</p>
  </>
}

// The closed form on a fixed small size, as a second way to see the same list.
function ClosedFormTable() {
  const n = 3
  const rows = Array.from({ length: 1 << n }, (_, i) => ({ i, shifted: i >> 1, gray: i ^ (i >> 1) }))
  return <table aria-label="Closed form for n equal to 3" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <thead><tr><th>i</th><th>i in binary</th><th>i shifted right</th><th>XOR gives code</th></tr></thead>
    <tbody>{rows.map(row => <tr key={row.i}>
      <td>{row.i}</td>
      <td><BitWord value={row.i} n={n} /></td>
      <td><BitWord value={row.shifted} n={n} /></td>
      <td><BitWord value={row.gray} n={n} /> = {row.gray}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const n = run?.input ?? 0

  if (IMPLEMENTATION_FILTERS[id]) {
    const frame = beat?.frame
    if (!frame) return <p>This step does not run for the current input.</p>
    return <>
      <p>{frame.message}</p>
      {frame.phase === 'init' && <CodeList codes={frame.result} n={n} label="Codes so far" />}
      {frame.phase === 'mirror' && <>
        <CodeList codes={frame.result} n={n} label="Existing codes" />
        <CodeList codes={[...frame.result].reverse()} n={n} label="Copies in reverse order" />
      </>}
      {frame.phase === 'add' && <>
        <CodeList codes={frame.result} n={n} label="Codes so far" fresh={frame.result.length - 1} bit={frame.bit} />
        <PairCheck a={frame.source} b={frame.added} n={n} label={`Source ${frame.source} and new code ${frame.added}`} />
      </>}
      {frame.phase === 'done' && <CodeList codes={frame.result} n={n} label="Final codes" />}
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
    <NeighbourChecks run={run} />
  </>

  if (id === 'req-one-bit') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairCheck a={0b011} b={0b010} n={3} label="A valid step: 011 and 010" />
    <PairCheck a={0b00} b={0b11} n={2} label="Not a valid step: 00 and 11" />
  </>

  if (id === 'req-start-zero') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CodeList codes={[0]} n={Math.max(n, 1)} label="First code" />
  </>

  if (id === 'intuition-seam') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Seam run={run} />
  </>

  if (id === 'edge-zero-bits') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CodeList codes={buildTrace(0).result} n={1} label="Codes for n equal to 0" />
  </>

  if (id === 'edge-one-bit') return <>
    <p>{SCENE_TEXT[id]}</p>
    <CodeList codes={buildTrace(1).result} n={1} label="Codes for n equal to 1" />
  </>

  if (id === 'alt-closed-form') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ClosedFormTable />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RoundSizes run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
