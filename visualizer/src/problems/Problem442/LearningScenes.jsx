// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { buildTrace, parseInput } from './algorithm.js'

// Authored sample inputs (not from the statement). Each edge scene shows one of them.
export const edgeExamples = [
  { sceneId: 'edge-single', label: 'One value', input: '[1]' },
  { sceneId: 'edge-no-duplicate', label: 'Every value appears once', input: '[2,1]' },
  { sceneId: 'edge-value-n', label: 'Largest value repeats at the end', input: '[3,1,3]' },
  { sceneId: 'edge-repeat-slot', label: 'Repeats share one slot', input: '[5,4,4,1,2]' },
]

const SAMPLE = '[5,4,4,1,2]'

// Each implementation scene shows the trace frames that match one kind of decision.
export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-read': frame => frame.phase === 'read',
  'impl-check': frame => frame.phase === 'check',
  'impl-found': frame => frame.phase === 'found',
  'impl-mark': frame => frame.phase === 'mark',
  'impl-done': frame => frame.phase === 'done',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with an empty result list. The array itself is the only marking space.',
  'impl-read': 'Read the next value and find its slot, which is the value minus one.',
  'impl-check': 'Look at the target slot. A negative sign means an earlier value already flipped it.',
  'impl-found': 'The slot was already negative, so this value is a duplicate. Record it once.',
  'impl-mark': 'The slot was positive, so this is the first visit. Flip its sign to mark the value as seen.',
  'impl-done': 'Every position has been read, so the result holds exactly the values that appeared twice.',
}

// Narration for every non-implementation scene. Each beat is two to four sentences.
export const SCENE_TEXT = {
  'input-output': 'The input is an array of n integers. Every value is between 1 and n, and each value appears once or twice. The output is the list of values that appear twice, in any order.',
  'expected-answer': 'The answer lists every value that appears twice. Values that appear once are not listed, and the answer is built only from the duplicates found during the pass.',
  'req-value-slot': 'Because values run from 1 to n, each value can point at a real slot: value v points at slot v minus one. That link is what lets the array remember which values it has seen.',
  'intuition-sign-flag': 'The first time a value is seen, its slot is flipped to negative. A later copy of the same value points at that same slot, sees the negative sign, and knows it is a repeat. No extra memory is needed.',
  'intuition-second-visit': 'A value can only point at one slot, so the second copy always lands on the slot the first copy marked. That is why a negative sign means a repeat and not a coincidence.',
  'edge-single': 'With one value there is nothing to compare against. The slot it points at is still positive, so it is marked and no duplicate is reported.',
  'edge-no-duplicate': 'When no value repeats, every slot is marked once and the result stays empty. An empty result is a valid answer, not an error.',
  'edge-value-n': 'The largest possible value, n, points at the last slot. A repeat there is found the same way as any other repeat.',
  'edge-repeat-slot': 'Two different values can point at the same slot after one of them has been flipped. The sign check uses the absolute value, so the repeat is still read correctly.',
  'alt-hash-set': 'A set remembers every value it has read, and a value already in the set is a duplicate. This is simple and correct, but the set takes O(n) extra memory.',
  'chosen-strategy': 'The sign marking pass reads each position once and keeps the array as its own marker. It uses O(n) time and O(1) extra space besides the output list.',
}

const CELL = {
  base: { minWidth: 40, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, border: '2px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center', background: 'var(--surface)', color: 'var(--text)' },
  seen: { background: '#ecfdf5', borderColor: '#10b981', color: '#0f172a' },
  target: { borderStyle: 'dashed', borderColor: '#f59e0b' },
  read: { background: '#fef2f2', borderColor: '#dc2626', color: '#0f172a' },
}

// The array as slots. A negative value means the slot was already visited.
function SlotBoard({ values, target = null, current = null, label = 'Array slots' }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((value, slot) => {
      const style = { ...CELL.base, ...(value < 0 ? CELL.seen : null), ...(slot === target ? CELL.target : null), ...(slot === current ? CELL.read : null) }
      return <span key={slot} style={style}>
        <small style={{ fontSize: '0.7em', opacity: 0.7 }}>{slot}</small>
        <strong>{value}</strong>
        <small style={{ fontSize: '0.7em' }}>{slot === current ? 'read i' : slot === target ? 'target' : ''}</small>
      </span>
    })}
  </div>
}

// Shows a sample run with the frame of interest, or the authored sample when the user's run never reaches it.
function pickFrame(run, test) {
  const own = run.frames.find(test)
  if (own) return { run, frame: own }
  const sample = buildTrace(parseInput(SAMPLE))
  return { run: sample, frame: sample.frames.find(test) }
}

function Outcome({ run }) {
  const last = run.frames[run.frames.length - 1]
  return <>
    <SlotBoard values={last.values} label="Final array" />
    <p>Result for the current input: <output>{run.result.length ? run.result.join(', ') : 'empty list'}</output></p>
  </>
}

// Each value points at exactly one slot. The table lists the pointer for every value in the sample.
function ValueToSlot() {
  const values = [3, 1, 3, 2]
  return <>
    <SlotBoard values={values} label="Sample values" />
    <table>
      <thead><tr><th>Value</th><th>Target slot</th></tr></thead>
      <tbody>{values.map((v, i) => <tr key={i}><td>{v}</td><td>{v - 1}</td></tr>)}</tbody>
    </table>
  </>
}

// Each frame in the run is one read. Shows the value read and the slot it points at.
function ReadFrames({ run }) {
  const reads = run.frames.filter(IMPLEMENTATION_FILTERS['impl-read'])
  if (!reads.length) return <p>This step does not run for the current input.</p>
  return <ol>{reads.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <SlotBoard values={frame.values} target={frame.index} current={frame.i} />
  </li>)}</ol>
}

// Comparison frames: the slot's sign decides between duplicate and new.
function CheckFrames({ run }) {
  const checks = run.frames.filter(frame => frame.phase === 'check' || frame.phase === 'found')
  if (!checks.length) return <p>This step does not run for the current input.</p>
  return <ol>{checks.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <SlotBoard values={frame.values} target={frame.index} current={frame.i} />
    {frame.compare && <p>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}: {frame.compare.verdict}</p>}
  </li>)}</ol>
}

// Mark frames show the array after the sign flip, so the new negative slot is visible.
function MarkFrames({ run }) {
  const marks = run.frames.filter(IMPLEMENTATION_FILTERS['impl-mark'])
  if (!marks.length) return <p>This step does not run for the current input.</p>
  return <ol>{marks.map((frame, k) => <li key={k}>
    <p>{frame.message}</p>
    <SlotBoard values={frame.values} target={frame.index} current={frame.i} label="Array after the flip" />
  </li>)}</ol>
}

// Shows the first repeat: the slot already negative when the value arrives.
function FirstDuplicate({ run }) {
  const { run: source, frame } = pickFrame(run, f => f.phase === 'found')
  return <>
    <SlotBoard values={frame.values} target={frame.index} current={frame.i} label="Array at the repeat" />
    <p>{frame.message} The duplicates found so far are <output>{frame.duplicates.join(', ') || 'none'}</output>.</p>
    {source !== run && <p><em>This run has no repeat, so the sample {SAMPLE} is shown.</em></p>}
  </>
}

// Lists the marking and duplicate decisions in order, so the single pass is visible.
function Decisions({ run }) {
  const steps = run.frames.filter(frame => frame.phase === 'found' || frame.phase === 'mark')
  return <>
    <ol>{steps.map((frame, k) => <li key={k}>{frame.phase === 'found' ? 'Duplicate recorded' : 'Slot marked'} for position {frame.i}: {frame.message}</li>)}</ol>
    <p>Each position is read once, so the pass takes n steps.</p>
  </>
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id)
  if (!example) return null
  const sample = buildTrace(parseInput(example.input))
  const last = sample.frames[sample.frames.length - 1]
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong></p>
    <SlotBoard values={last.values} label="Final array for this example" />
    <p>Result for this example: <output>{sample.result.length ? sample.result.join(', ') : 'empty list'}</output></p>
  </section>
}

// Shows that a second visit to the same value hits the flipped slot.
function RepeatSlot() {
  const sample = buildTrace(parseInput(SAMPLE))
  const hits = sample.frames.filter(frame => frame.phase === 'found')
  return <>
    <p>In {SAMPLE}, the value 4 appears at positions 1 and 2. Both point at slot 3.</p>
    {hits.map((frame, k) => <SlotBoard key={k} values={frame.values} target={frame.index} current={frame.i} label="Repeat hit" />)}
  </>
}

// Two ways to remember seen values. The set uses extra memory; the sign marks reuse the array.
function Alternatives() {
  return <table>
    <thead><tr><th>Method</th><th>Time</th><th>Extra space</th></tr></thead>
    <tbody>
      <tr><td>Hash set</td><td>O(n)</td><td>O(n)</td></tr>
      <tr><td>Sign marking in place</td><td>O(n)</td><td>O(1) besides the output</td></tr>
    </tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id

  if (IMPLEMENTATION_FILTERS[id]) {
    const frames = run.frames.filter(IMPLEMENTATION_FILTERS[id])
    if (!frames.length) return <p>This step does not run for the current input.</p>
    return <ol>{frames.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <SlotBoard values={frame.values} target={frame.index} current={frame.i} />
    </li>)}</ol>
  }

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>

  if (id === 'input-output' || id === 'expected-answer') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Outcome run={run} />
  </>

  if (id === 'req-value-slot') return <>
    <p>{SCENE_TEXT[id]}</p>
    <ValueToSlot />
  </>

  if (id === 'intuition-sign-flag' || id === 'intuition-second-visit') return <>
    <p>{SCENE_TEXT[id]}</p>
    <RepeatSlot />
  </>

  if (id === 'alt-hash-set') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Alternatives />
  </>

  if (id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <Decisions run={run} />
  </>

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>
}

// Narration beats for the guided story. Each implementation beat is tied to its trace frame.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    const frames = run.frames.filter(filter)
    return frames.map(frame => ({ title: scene.title, narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`, frame }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}
