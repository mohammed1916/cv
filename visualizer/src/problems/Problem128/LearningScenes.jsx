// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Own sample input, used only when the current input never reaches a scene's picture.
const SAMPLE_INPUT = '{"nums":[8,3,5,6,4,20,21]}'
const traceFor = input => buildTrace(parseInput(input))

// Frame filters for the implementation scenes. Each scene shows the frames of one kind of decision.
const IMPLEMENTATION_FILTERS = {
  'impl-build-set': frame => frame.activeLine === 2,
  'impl-init-longest': frame => frame.activeLine === 3,
  'impl-skip': frame => frame.phase === 'scan' && frame.hasLeftNeighbor === true,
  'impl-start': frame => frame.phase === 'scan' && frame.hasLeftNeighbor === false,
  'impl-chain': frame => frame.phase === 'chain',
  'impl-expand': frame => frame.phase === 'expand',
  'impl-update': frame => frame.phase === 'update',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-build-set': 'Put every input value into a hash set. Duplicates collapse, and each membership check becomes one lookup.',
  'impl-init-longest': 'Set the record to zero before any run is measured.',
  'impl-skip': 'The value one below is in the set, so this value continues a run that began earlier. It is skipped.',
  'impl-start': 'The value one below is missing, so this value starts a run. Counting begins here.',
  'impl-chain': 'Count the run from its start. The chain is checked again after each step.',
  'impl-expand': 'The next value is in the set, so the run grows by one.',
  'impl-update': 'The finished run is compared with the record. The larger length is kept.',
  'impl-done': 'Every value has been visited, so the record is the answer.',
}

const SCENE_TEXT = {
  'input-output': 'The input is a list of integers in any order. The answer is the length of the longest run of consecutive integers.',
  'expected-answer': 'The answer is one number: the length of the longest run of consecutive integers.',
  'set-build': 'The set keeps one copy of each value. The loop below visits each distinct value once, in this order.',
  'scan-skip': 'For each value, the code asks whether the value one below is present. When it is, the value is not a run start.',
  'scan-start': 'When the value one below is missing, the value begins a run, and only then is the run counted.',
  'count-run': 'From a run start, the code checks the next integer, then the one after, until a value is missing. Each check is one set lookup.',
  'record-update': 'Each finished run is compared with the record so far. The record only goes up.',
  'result-run': 'The record holds the longest run found. Its members are highlighted on the value row.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id] ?? IMPLEMENTATION_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const CHIP = {
  base: { minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: 'var(--surface)', color: 'var(--text)' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  start: { background: 'var(--surface)', color: 'var(--text)', fontWeight: 700, borderColor: 'var(--primary)' },
  chain: { background: 'var(--primary)', color: 'var(--on-primary, #fff)' },
  check: { background: 'var(--surface)', color: 'var(--text)', borderStyle: 'dashed' },
  missing: { background: 'transparent', color: 'var(--text)', borderStyle: 'dashed', opacity: 0.6 },
  skip: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

// One row of number chips. Each chip has a state (its colour) and an optional caption under it.
function ValueRow({ label, cells }) {
  if (!cells.length) return <p><em>nothing to show</em></p>
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'flex-start', margin: '8px 0' }}>
    {cells.map((cell, index) => <span key={index} style={{ ...CHIP.base, ...CHIP[cell.state] }}>
      <span>{cell.value}</span>
      {cell.caption && <small style={{ fontSize: '0.7em' }}>{cell.caption}</small>}
    </span>)}
  </div>
}

// The whole set in visit order, with the frame's current value, earlier run starts and skipped values marked.
function ScanRow({ run, frame }) {
  const starts = new Set(frame?.visitedStarts ?? [])
  const skipped = new Set(frame?.skippedNums ?? [])
  const values = run.uniqueSet ? [...run.uniqueSet] : []
  const cells = values.map(value => ({
    value,
    state: frame?.num === value ? 'current' : skipped.has(value) ? 'skip' : starts.has(value) ? 'start' : 'kept',
    caption: frame?.num === value ? 'now' : '',
  }))
  return <ValueRow label="Set in visit order" cells={cells} />
}

// Finds the first run whose frames match test. If the current input never reaches it, uses the sample run.
function pickRun(run, test) {
  if (run.frames.some(test)) return run
  return traceFor(SAMPLE_INPUT)
}

function InputOutput({ run }) {
  const nums = run.input?.nums ?? []
  return <>
    <ValueRow label="Input values" cells={nums.map(value => ({ value, state: 'kept', caption: '' }))} />
    <p>Result for the current input: <output>{run.result}</output></p>
  </>
}

function SetBuild({ run }) {
  const duplicates = (run.input?.nums?.length ?? 0) - (run.uniqueSet?.length ?? 0)
  return <>
    <ScanRow run={run} frame={null} />
    <p>{run.uniqueSet?.length ?? 0} distinct value(s) are in the set{duplicates > 0 ? `; ${duplicates} duplicate(s) collapsed` : ''}.</p>
  </>
}

function FrameList({ run, frames }) {
  return <ol>{frames.map((frame, k) => <li key={k}>
    <ScanRow run={run} frame={frame} />
    <p>{frame.message}</p>
  </li>)}</ol>
}

function ScanSkip({ run }) {
  const target = pickRun(run, f => f.phase === 'scan' && f.hasLeftNeighbor === true)
  const frames = target.frames.filter(f => f.phase === 'scan' && f.hasLeftNeighbor === true)
  return <>
    <p>{SCENE_TEXT['scan-skip']}</p>
    {frames.length ? <FrameList run={target} frames={frames} /> : <p>No value in this input has a neighbour below it.</p>}
  </>
}

function ScanStart({ run }) {
  const target = pickRun(run, f => f.phase === 'scan' && f.hasLeftNeighbor === false)
  const frames = target.frames.filter(f => f.phase === 'scan' && f.hasLeftNeighbor === false)
  return <>
    <p>{SCENE_TEXT['scan-start']}</p>
    <ol>{frames.map((frame, k) => <li key={k}>
      <ValueRow label="Value one below" cells={[
        { value: frame.leftNeighbor, state: 'missing', caption: 'missing' },
        { value: frame.num, state: 'current', caption: 'start' },
      ]} />
      <p>{frame.message}</p>
    </li>)}</ol>
  </>
}

// Walks one run upward. Each chain or expand frame shows the values counted so far and the next value checked.
function CountRun({ run }) {
  const target = pickRun(run, f => f.phase === 'chain' && f.currentSequence.length >= 2)
  const stop = target.frames.find(f => f.phase === 'chain' && f.currentSequence.length >= 2)
  const frames = target.frames.filter(f => f.num === stop.num && (f.phase === 'chain' || f.phase === 'expand'))
  return <>
    <p>{SCENE_TEXT['count-run']}</p>
    <ol>{frames.map((frame, k) => {
      const next = frame.curr + 1
      const present = target.uniqueSet.has(next)
      return <li key={k}>
        <ValueRow label="Counted run and next check" cells={[
          ...frame.currentSequence.map(value => ({ value, state: 'chain', caption: '' })),
          { value: next, state: 'check', caption: present ? 'in set' : 'not in set' },
        ]} />
        <p>{frame.message}</p>
      </li>
    })}</ol>
  </>
}

function RecordUpdate({ run }) {
  const target = pickRun(run, f => f.phase === 'update')
  const frames = target.frames.filter(f => f.phase === 'update')
  return <>
    <p>{SCENE_TEXT['record-update']}</p>
    <ol>{frames.map((frame, k) => <li key={k}>
      <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}. {frame.compare.verdict}</p>
    </li>)}</ol>
  </>
}

function ResultRun({ run }) {
  const best = new Set(run.bestSequence ?? [])
  const cells = (run.uniqueSet ? [...run.uniqueSet] : []).map(value => ({
    value, state: best.has(value) ? 'chain' : 'skip', caption: '',
  }))
  return <>
    <p>{SCENE_TEXT['result-run']}</p>
    <ValueRow label="Best run" cells={cells} />
    <p>Longest run: <output>{run.result}</output>{run.bestSequence?.length ? ` (${run.bestSequence.join(', ')})` : ''}.</p>
  </>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return <p>Enter valid input to see this step.</p>

  const filter = IMPLEMENTATION_FILTERS[id]
  if (filter) {
    const frames = run.frames.filter(filter)
    if (!frames.length) return <p>This step does not run for the current input.</p>
    if (id === 'impl-build-set') return <><p>{IMPLEMENTATION_TEXT[id]}</p><SetBuild run={run} /></>
    return <>
      <p>{IMPLEMENTATION_TEXT[id]}</p>
      <FrameList run={run} frames={frames} />
    </>
  }

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <InputOutput run={run} />
  </>

  if (id === 'set-build') return <SetBuild run={run} />
  if (id === 'scan-skip') return <ScanSkip run={run} />
  if (id === 'scan-start') return <ScanStart run={run} />
  if (id === 'count-run') return <CountRun run={run} />
  if (id === 'record-update') return <RecordUpdate run={run} />
  if (id === 'result-run') return <ResultRun run={run} />

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}
