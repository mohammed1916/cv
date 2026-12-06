// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

const traceFor = input => buildTrace(parseInput(input))

// Own sample inputs for the edge scenes (not statement examples).
export const edgeExamples = [
  { sceneId: 'edge-too-short', label: 'Too few digits for four octets', input: '12' },
  { sceneId: 'edge-leading-zero', label: 'Zeros inside an octet', input: '1010' },
  { sceneId: 'edge-zero-octets', label: 'A lone zero is a valid octet', input: '3030' },
]

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-enter': frame => frame.phase === 'enter',
  'impl-try': frame => frame.phase === 'try_part',
  'impl-check': frame => frame.phase === 'check_valid' || frame.phase === 'reject',
  'impl-recurse': frame => frame.phase === 'recurse' || frame.phase === 'undo',
  'impl-record': frame => frame.phase === 'check_parts' || frame.phase === 'valid_ip' || frame.phase === 'extra_chars' || frame.phase === 'dead_end' || frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty result and no octets chosen.',
  'impl-enter': 'Each call chooses the octet that begins at its start index. Four octets already chosen means the call only checks the end and returns.',
  'impl-try': 'The loop tries segments of one, two and three digits that begin at the start index.',
  'impl-check': 'A segment is kept only when its value is at most 255 and it has no leading zero (a lone 0 is fine).',
  'impl-recurse': 'A valid segment joins the chosen octets, the search continues after it, and then the segment is removed again.',
  'impl-record': 'When four octets are chosen, the address is recorded only if the segments used every digit.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is a string of digits. The output is every way to insert three dots so the digits form four octets, each from 0 to 255. If no split works, the result is empty.',
  'req-four-octets': 'An address has exactly four octets, and together they must use every digit in order. Dots can only go between digits, so the search places three cuts. The results below are the splits that this run recorded.',
  'req-octet-rule': 'An octet is one to three digits. It is valid when its value is at most 255 and it does not start with a zero unless it is exactly 0. The table uses the examples in this note only.',
  'edge-too-short': 'Four octets need at least four digits, so this input can never form an address. The search still runs, but every path ends in a dead end and nothing is recorded.',
  'edge-leading-zero': 'In 1010, a segment that starts with 0 and has more than one digit is rejected. The search still finds an address that uses single zeros as octets.',
  'edge-zero-octets': 'A single 0 is a valid octet, so 3030 can split into 3.0.3.0. The rule rejects leading zeros only when a segment has more than one digit.',
  'chosen-strategy': 'Backtracking tries each length for the current octet, keeps only valid octets, and undoes each choice after exploring it. With at most three choices per octet there are at most 81 splits, so the search is small.',
  'alt-check-after': 'Another approach splits the string first and then checks each piece. The backtracking version rejects bad octets early, so it never builds a split that cannot succeed.',
}

const CELL = {
  base: { minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  seg: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  bad: { background: '#fee2e2', color: '#0f172a', border: '2px solid #ef4444', fontWeight: 700 },
  start: { outline: '2px solid #f59e0b', outlineOffset: 1 },
}

// The digits, with the segment under test highlighted and the start index marked.
function DigitStrip({ s, frame }) {
  const inSegment = i => frame.segment !== null && frame.start !== null && i >= frame.start && i <= (frame.end ?? frame.start)
  return <div aria-label="Digits" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {[...s].map((ch, i) => {
      const state = inSegment(i) ? (frame.valid === false ? 'bad' : 'seg') : 'kept'
      return <span key={i} style={{ ...CELL.base, ...CELL[state], ...(frame.start === i ? CELL.start : null) }}>
        <span>{ch}</span>
        <small style={{ fontSize: '0.7em' }}>{i}</small>
      </span>
    })}
  </div>
}

// The octets chosen so far, shown as the address being built.
function Octets({ parts }) {
  return <p aria-label="Octets chosen">
    Octets so far ({parts.length}/4): <output>{parts.length === 0 ? '(none)' : parts.join('.')}</output>
  </p>
}

// Two numbers compared, with the verdict the code reaches.
function Compare({ compare }) {
  if (!compare) return null
  return <p aria-label="Comparison">
    {compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}: <strong>{compare.verdict}</strong>
  </p>
}

// Shows the ring of octet lengths the loop tries, so the three choices are visible.
function LengthChoices({ s, start }) {
  const lengths = [1, 2, 3].filter(len => start + len <= s.length)
  return <p aria-label="Lengths tried">
    From index {start}: {lengths.map(len => <span key={len} style={{ ...CELL.base, ...CELL.kept, marginRight: 4 }}>{s.slice(start, start + len)}</span>)}
  </p>
}

// The valid addresses found by the search so far.
function Results({ result, total }) {
  return <section aria-label="Recorded addresses">
    <p>Results ({result.length} of {total}):</p>
    {result.length === 0 ? <p><em>none recorded yet</em></p>
      : <ul>{result.map(address => <li key={address}><output>{address}</output></li>)}</ul>}
  </section>
}

function Outcome({ run }) {
  return <>
    <Results result={run.result} total={run.result.length} />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(' , ') : 'no valid address'}</output></p>
  </>
}

function RuleTable() {
  const rows = ['7', '07', '255', '256', '0', '00']
  return <table aria-label="Octet rule examples">
    <thead><tr><th>Segment</th><th>Value</th><th>Valid octet?</th></tr></thead>
    <tbody>{rows.map(segment => {
      const value = Number(segment)
      const valid = segment.length <= 3 && (segment.length === 1 || segment[0] !== '0') && value <= 255
      return <tr key={segment}><td><code>{segment}</code></td><td>{value}</td><td>{valid ? 'yes' : 'no'}</td></tr>
    })}</tbody>
  </table>
}

// Runs the solver on the edge scene's own sample input and lists what it records.
function ExampleRun({ input }) {
  const sample = traceFor(input)
  return <section aria-label="Example run">
    <p>Input <code>{input}</code>:</p>
    <Results result={sample.result} total={sample.result.length} />
  </section>
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.why}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <DigitStrip s={run.input} frame={frame} />
      {frame.start !== null && frame.segment === null && frame.start < run.input.length && <LengthChoices s={run.input} start={frame.start} />}
      <Octets parts={frame.parts} />
      <Compare compare={frame.compare} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) {
    const example = edgeExamples.find(item => item.sceneId === id)
    return <>
      <p>{SCENE_TEXT[id]}</p>
      {example && <ExampleRun input={example.input} />}
    </>
  }

  if (id === 'input-output' || id === 'req-four-octets' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-octet-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RuleTable />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
