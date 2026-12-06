// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses,
// or from an authored sample run for the edge scenes. The inputs below are our own examples.
import { buildTrace, parseInput, ROTATION } from './algorithm.js'

// Scene ids used by the guided walkthrough. The shared wiring reads the stage list and the ids.
export const GUIDED_STAGES = [
  { id: 'problem', label: 'Problem', title: 'Understand the problem', scenes: ['input-output', 'rule-rotation'] },
  { id: 'intuition', label: 'Intuition', title: 'Develop intuition', scenes: ['pair-compare', 'pair-advance', 'pair-mismatch'] },
  { id: 'edges', label: 'Edges', title: 'Check the edge cases', scenes: ['edge-centre', 'edge-no-rotation', 'edge-mismatch'] },
  { id: 'implementation', label: 'Implement', title: 'Build the solution', scenes: ['impl-start', 'impl-check', 'impl-advance', 'impl-finish'] },
]

// Authored sample inputs for the edge scenes. None of them is taken from a problem statement.
export const EDGE_EXAMPLES = {
  'edge-centre': { label: 'Odd length with a self-rotating centre', num: '18081' },
  'edge-no-rotation': { label: 'A digit with no rotation at the start', num: '2002' },
  'edge-mismatch': { label: 'Both ends rotate, but the pair does not match', num: '1690' },
}

// Implementation scenes show the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-check': frame => frame.phase === 'compare' || frame.phase === 'reject',
  'impl-advance': frame => frame.phase === 'advance',
  'impl-finish': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start the two pointers at the ends of the digit string, with the rotation table ready.',
  'impl-check': 'For the pointed pair, return false when the left digit has no rotation or the rotation is not the right digit. Otherwise the pair is fine.',
  'impl-advance': 'The pair passed, so move both pointers one place toward the centre.',
  'impl-finish': 'When the pointers cross, every pair passed and the function returns true.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
const SCENE_TEXT = {
  'input-output': 'The input is a string of digits. The output is true when the number looks the same after a 180-degree turn, and false otherwise. Turning the number reverses the order of the digits, and each digit turns into its partner.',
  'rule-rotation': 'Only some digits survive a turn. 0, 1 and 8 turn into themselves, 6 and 9 turn into each other, and 2, 3, 4, 5 and 7 cannot turn into any digit. The table is the whole rule for a single digit.',
  'pair-compare': 'The left digit turns, and the result must equal the digit at the mirror position on the right. The highlighted pair shows the two digits being compared in this step.',
  'pair-advance': 'When a pair matches, both pointers move one place toward the centre. Each pair is an independent check, so the next pair is compared the same way.',
  'pair-mismatch': 'A single failing pair settles the answer. The check stops at that pair, because no other pair can repair it.',
  'edge-centre': 'With an odd length, the middle digit has no mirror partner. It must turn into itself, so only 0, 1 and 8 can sit in the centre. Here the centre is 0, which turns into itself.',
  'edge-no-rotation': 'The first digit is 2, which has no rotation. The check fails on the first pair and returns false straight away, even though the other digits are valid.',
  'edge-mismatch': 'Both outer digits have a rotation, but 1 turns into 1 while the right digit is 0. The mirror position must hold the rotated digit, so this pair fails.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

// Digit cells of the input. The pointed pair is highlighted, checked positions are dimmed,
// and each digit shows its rotation underneath.
function DigitStrip({ digits, frame }) {
  const left = frame?.left ?? null
  const right = frame?.right ?? null
  const failed = frame?.phase === 'reject'
  return <div aria-label="Digit strip" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {[...digits].map((digit, index) => {
      const pointed = index === left || index === right
      const checked = left !== null && (index < left || index > right)
      let state = 'open'
      if (checked) state = 'checked'
      if (pointed) state = failed ? 'failed' : 'pair'
      const rotation = ROTATION[digit] ?? 'none'
      return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <span style={{ ...CELL.base, ...CELL[state] }}>{digit}</span>
        <small>{index === left ? 'left' : index === right ? 'right' : ''}</small>
        <small style={{ fontSize: '0.75em' }}>turns to {rotation}</small>
      </div>
    })}
  </div>
}

const CELL = {
  base: { minWidth: 36, height: 36, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', boxSizing: 'border-box' },
  open: { background: 'var(--surface)', color: 'var(--text)' },
  checked: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
  pair: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  failed: { background: '#fecaca', color: '#0f172a', fontWeight: 700, borderColor: '#dc2626' },
}

// Rotation table: the complete single-digit rule.
function RotationTable() {
  const rows = Object.keys(ROTATION).map(Number).sort((a, b) => a - b)
  return <table aria-label="Rotation table">
    <thead><tr><th>Digit</th><th>Turns into</th></tr></thead>
    <tbody>{rows.map(digit => <tr key={digit}><td>{digit}</td><td>{ROTATION[digit]}</td></tr>)}</tbody>
  </table>
}

// Shows each frame of one kind as a strip with its message.
function Walk({ run, phases }) {
  const frames = run.frames.filter(frame => phases.includes(frame.phase))
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <DigitStrip digits={run.input} frame={frame} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <DigitStrip digits={run.input} frame={last} />
    <p>Result for the current input: <output>{String(run.result)}</output></p>
  </>
}

// Shows the rotation of the first pointed pair, so the rule is visible on real digits.
function FirstPair({ run }) {
  const frame = run.frames.find(item => item.phase === 'compare' || item.phase === 'reject')
  if (!frame) return <p>No pair is checked for the current input.</p>
  return <>
    <DigitStrip digits={run.input} frame={frame} />
    <p>{frame.why}</p>
  </>
}

function EdgeScene({ id }) {
  const example = EDGE_EXAMPLES[id]
  const sample = buildTrace(parseInput(example.num))
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: num = {example.num}</p>
    <Walk run={sample} phases={['compare', 'reject', 'done']} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeScene id={id} />
  </>

  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <ol>{frames.map((frame, index) => <li key={index}>
        <DigitStrip digits={run.input} frame={frame} />
        <p>{frame.message}</p>
      </li>)}</ol>
    </>
  }

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'rule-rotation') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RotationTable />
  </>

  if (id === 'pair-compare') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FirstPair run={run} />
  </>

  if (id === 'pair-advance') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Walk run={run} phases={['advance']} />
  </>

  if (id === 'pair-mismatch') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Walk run={run} phases={['reject']} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
