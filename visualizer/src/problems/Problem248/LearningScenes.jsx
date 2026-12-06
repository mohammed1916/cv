// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { PAIRS, phases } from './algorithm.js'

// Scene ids in reading order. Each one follows one line of the pseudocode in algorithm.js.
export const SCENES = [
  { id: 'input-output', title: 'Input and answer' },
  { id: 'start-total', title: 'Start the count' },
  { id: 'pair-rule', title: 'Digits that turn into digits' },
  { id: 'length-layers', title: 'Lengths between the bounds' },
  { id: 'bound-check', title: 'Check each candidate' },
  { id: 'done', title: 'Return the count' },
]

const SCENE_TEXT = {
  'input-output': 'The input is two decimal strings, low and high, and the range includes both ends. The answer is how many whole numbers in that range read the same after a 180-degree turn. Leading zeros are not allowed, except the number 0.',
  'start-total': 'The count starts at zero. Nothing has been checked yet, so the list of counted numbers is empty.',
  'pair-rule': 'When a number is turned 180 degrees, each digit moves to the opposite end and changes. 0, 1 and 8 stay the same, 6 becomes 9, and 9 becomes 6. The pairs below are the only ways two matching positions can be filled.',
  'length-layers': 'Only lengths from the length of low to the length of high can hold an answer. Each length gets its candidates built from the outside in, one matching pair at a time.',
  'bound-check': 'A candidate of the lowest length must be at least low, and a candidate of the highest length must be at most high. Lengths in the middle have no bound to check, so every candidate there is counted.',
  done: 'Every length has been checked, so the loop ends and the total is returned.',
}

// Narration for one frame of a scene. The frame carries the real reason it was emitted.
const frameNarration = frame => frame.why

// Returns one step per frame of the scene, for the walkthrough. Missing runs give no steps.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const frames = run.frames
  const pick = (test) => frames.filter(test)
  switch (scene.id) {
    case 'input-output':
      return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
    case 'start-total':
      return pick(f => f.phase === 'init').map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frameNarration(frame)}`, frame }))
    case 'pair-rule':
      return [{ title: scene.title, narration: SCENE_TEXT[scene.id] }]
    case 'length-layers':
      return pick(f => f.phase === 'length').map(frame => ({ title: scene.title, narration: frameNarration(frame), frame }))
    case 'bound-check':
      return pick(f => f.phase === 'check' || f.phase === 'count').map(frame => ({ title: scene.title, narration: frameNarration(frame), frame }))
    case 'done':
      return pick(f => f.phase === 'done').map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frameNarration(frame)}`, frame }))
    default:
      return []
  }
}

const CHIP = {
  display: 'inline-flex', alignItems: 'center', padding: '3px 8px', borderRadius: 6,
  border: '1px solid var(--border)', fontFamily: 'monospace', fontSize: 13,
}

function Chips({ label, values, tone }) {
  if (!values.length) return <small>{label}: none yet</small>
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
    {values.map((value, index) => <span key={`${index}-${value}`} style={{
      ...CHIP,
      background: tone === 'new' && index === values.length - 1 ? 'var(--primary)' : 'var(--surface)',
      color: tone === 'new' && index === values.length - 1 ? 'var(--on-primary, #fff)' : 'var(--text)',
      fontWeight: tone === 'new' && index === values.length - 1 ? 700 : 400,
    }}>{value}</span>)}
  </div>
}

function Bounds({ run }) {
  const { low, high } = run.input
  return <div aria-label="Bounds" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
    <span style={CHIP}>low = {low}</span>
    <span style={CHIP}>high = {high}</span>
    <span style={CHIP}>lengths {low.length} to {high.length}</span>
  </div>
}

// The mapping of each digit to the digit it turns into. Only pairs that match in the candidate are drawn.
function PairRule() {
  return <table aria-label="Digit pairs" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
    <thead><tr><th style={{ padding: '2px 8px' }}>left</th><th style={{ padding: '2px 8px' }}>right</th></tr></thead>
    <tbody>{PAIRS.map(([a, b]) => <tr key={`${a}${b}`}>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{a}</td>
      <td style={{ padding: '2px 8px', textAlign: 'center' }}>{b}</td>
    </tr>)}</tbody>
  </table>
}

function LengthRow({ frame, run }) {
  const { low, high } = run.input
  const applies = [
    frame.length === low.length ? 'low bound applies' : null,
    frame.length === high.length ? 'high bound applies' : null,
  ].filter(Boolean)
  return <li>
    <p><strong>Length {frame.length}</strong>: {frame.candidateCount} candidates {applies.length ? `(${applies.join(', ')})` : '(no bound applies, every candidate counts)'}</p>
  </li>
}

function BoundRow({ frame }) {
  const compare = frame.compare
  return <li>
    <p>
      {compare
        ? <><strong>{compare.left.label} {frame.candidate}</strong> {compare.op} {compare.right.label.toLowerCase()} {compare.right.value}: {compare.verdict}</>
        : <>Length {frame.length} has no bound, so <strong>{frame.candidate}</strong> is counted.</>}
    </p>
    <Chips label="Counted so far" values={frame.counted} tone="new" />
  </li>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  const id = scene.id
  const frames = run.frames

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Bounds run={run} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>

  if (id === 'start-total') {
    const init = frames.find(f => f.phase === 'init')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Total: <output>{init ? init.total : 0}</output></p>
      <Chips label="Counted numbers" values={init ? init.counted : []} />
    </>
  }

  if (id === 'pair-rule') return <>
    <p>{SCENE_TEXT[id]}</p>
    <PairRule />
  </>

  if (id === 'length-layers') {
    const lengthFrames = frames.filter(f => f.phase === 'length')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ol>{lengthFrames.map((frame, index) => <LengthRow key={index} frame={frame} run={run} />)}</ol>
    </>
  }

  if (id === 'bound-check') {
    const checks = frames.filter(f => f.phase === 'check' || f.phase === 'count')
    if (!checks.length) return <p>This step does not run for the current input.</p>
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <ol>{checks.map((frame, index) => <BoundRow key={index} frame={frame} />)}</ol>
    </>
  }

  if (id === 'done') {
    const done = frames.find(f => f.phase === 'done')
    return <>
      <p>{SCENE_TEXT[id]}</p>
      <p>Return <output>{done ? done.result : run.result}</output>.</p>
      <Chips label="Counted numbers" values={done ? done.counted : run.frames.at(-1).counted} />
    </>
  }

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Phase names used by the frames, exported so a test can check that every scene covers a phase.
export const PHASE_IDS = phases.map(p => p.id)
