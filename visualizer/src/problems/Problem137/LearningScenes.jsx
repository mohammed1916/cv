// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { toBinaryString } from './algorithm.js'

const PHASE_FOR_SCENE = {
  'state-start': frame => frame.phase === 'init',
  'read-value': frame => frame.phase === 'loop',
  'update-ones': frame => frame.phase === 'update' && frame.subphase === 'ones',
  'update-twos': frame => frame.phase === 'update' && frame.subphase === 'twos',
  'result': frame => frame.phase === 'done',
}

const CELL = {
  base: { minWidth: 34, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)' },
  zero: { background: 'var(--surface)', color: 'var(--text)' },
  one: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  changed: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700, outline: '2px solid var(--primary)' },
}

// Each row is one bit position, read left (high bit) to right (low bit).
function BitRow({ label, bits, highlight = () => false }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 3, alignItems: 'center', margin: '4px 0', flexWrap: 'wrap' }}>
    <span style={{ minWidth: 90, fontFamily: 'monospace' }}>{label}</span>
    {bits.map((bit, index) => <span key={index} style={{ ...CELL.base, ...(bit === 1 ? CELL.one : CELL.zero), ...(highlight(index) ? CELL.changed : null) }}>{bit}</span>)}
  </div>
}

// The 2-bit counter per position: twos then ones, e.g. 10 means that bit has been seen twice.
function CounterGrid({ frame }) {
  const width = frame.bitWidth
  const bits = frame.bitStates ?? []
  const label = i => `b${width - 1 - i}`
  return <div aria-label="Bit counters" style={{ overflowX: 'auto' }}>
    <BitRow label="ones" bits={bits.map(b => b.onesBit)} />
    <BitRow label="twos" bits={bits.map(b => b.twosBit)} />
    <div style={{ display: 'flex', gap: 3, marginLeft: 90, fontSize: '0.75em', fontFamily: 'monospace' }}>
      {bits.map((_, i) => <span key={i} style={{ minWidth: 34, textAlign: 'center' }}>{label(i)}</span>)}
    </div>
    <p><small>A bit with twos 1 and ones 0 has been seen twice. Both 0 means seen zero or three times (cleared).</small></p>
  </div>
}

// Shows the value being read next to the counters, with the bits it toggles.
function IncomingValue({ frame }) {
  if (frame.currentNum == null) return null
  const width = frame.bitWidth
  const bits = [...toBinaryString(frame.currentNum, width)].map(Number)
  return <BitRow label={`nums[${frame.currentIndex}]`} bits={bits} highlight={i => frame.bitTransitions?.[i]?.changed} />
}

// Explains one bit position with its current and next counter states.
function TransitionTable({ frame }) {
  const rows = (frame.bitTransitions ?? []).filter(t => t.changed)
  if (!rows.length) return <p>No bit of this value is 1, so every counter stays as it was.</p>
  return <table>
    <thead><tr><th>bit</th><th>before (twos ones)</th><th>after</th><th>what happens</th></tr></thead>
    <tbody>{rows.map(t => <tr key={t.bitIndex}>
      <td>b{t.bitIndex}</td><td><code>{t.prevState}</code></td><td><code>{t.nextState}</code></td><td>{t.transitionNote}</td>
    </tr>)}</tbody>
  </table>
}

function StateScene({ frame }) {
  return <>
    <CounterGrid frame={frame} />
    <p>Both masks start at 0, so no bit has been counted yet.</p>
  </>
}

function ReadScene({ frame }) {
  return <>
    <IncomingValue frame={frame} />
    <CounterGrid frame={frame} />
    <p>{frame.why}</p>
  </>
}

function UpdateScene({ frame }) {
  return <>
    <IncomingValue frame={frame} />
    <CounterGrid frame={frame} />
    <TransitionTable frame={frame} />
    <p>{frame.why}</p>
  </>
}

function ResultScene({ frame, run }) {
  const width = frame.bitWidth
  const bits = [...toBinaryString(run.singleVal, width)].map(Number)
  return <>
    <BitRow label="answer bits" bits={bits} />
    <p>Only the single value's bits remain in ones, so ones = <output>{frame.singleVal}</output>.</p>
    <p>{frame.why}</p>
  </>
}

// One step per frame of the scene's phase. Narration comes from the frame's own reasoning.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const matches = PHASE_FOR_SCENE[scene.id]
  const frames = matches ? run.frames.filter(matches) : []
  if (!frames.length) return [{ title: scene.title, narration: scene.title, frame: null }]
  return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

export default function LearningScenes({ scene, run }) {
  const frames = run ? run.frames.filter(PHASE_FOR_SCENE[scene.id] ?? (() => false)) : []
  if (!frames.length) return <p>{scene.title}</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    {scene.id === 'state-start' && <StateScene frame={frame} />}
    {scene.id === 'read-value' && <ReadScene frame={frame} />}
    {(scene.id === 'update-ones' || scene.id === 'update-twos') && <UpdateScene frame={frame} />}
    {scene.id === 'result' && <ResultScene frame={frame} run={run} />}
  </li>)}</ol>
}
