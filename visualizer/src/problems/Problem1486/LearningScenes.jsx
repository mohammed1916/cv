import { buildTrace } from './algorithm.js'
import { EDGE_BY_ID } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Every picture below is computed from the same run that the walkthrough uses: run.input, run.frames and frame snapshots.
const CELL = {
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)',
}
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }

function Cell({ children, hot = false, muted = false, label, style }) {
  return <span aria-label={label} style={{
    ...CELL, ...(hot ? HOT : null),
    ...(muted ? { opacity: 0.45, borderStyle: 'dashed' } : null), ...style,
  }}>{children}</span>
}

// One labelled line of cells.
function Row({ label, children }) {
  return <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    {label ? <small style={{ minWidth: 120 }}>{label}</small> : null}
    {children}
  </div>
}

// Index caption above each cell, so the position i is visible next to its value.
function Indexed({ index, children }) {
  return <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center' }}>
    <small>i={index}</small>
    {children}
  </span>
}

// The n values start + 2i. A snapshot marks how many are already in the array and which one is active.
function ValueRow({ run, snapshot, label = 'Sequence' }) {
  const { n, start } = run.input
  const folded = snapshot ? snapshot.values.length : n
  const active = snapshot?.index ?? -1
  return <Row label={label}>
    <div aria-label="Sequence values" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {Array.from({ length: n }, (_, i) => <Indexed key={i} index={i}>
        <Cell hot={i === active} muted={i >= folded}>{start + 2 * i}</Cell>
      </Indexed>)}
    </div>
  </Row>
}

// A plain list of chips, such as a running XOR or a stored array.
function Chips({ items, label, hotAt = () => false }) {
  return <Row label={label}>
    {items.map((item, i) => <Cell key={i} hot={hotAt(i)}>{item}</Cell>)}
  </Row>
}

function runningXor(values) {
  const out = []
  let acc = 0
  for (const v of values) { acc ^= v; out.push(acc) }
  return out
}

function lastFrame(run, phase) {
  const frames = run.frames.filter(f => f.phase === phase)
  return frames.at(-1)
}

function bitLength(v) { return v.toString(2).length }

// Binary rows, one per value, then the XOR. A column where the total has a 1 is highlighted.
// Only used for short inputs, so the table stays readable.
function BinaryTable({ rows, total }) {
  const width = Math.max(1, bitLength(total), ...rows.map(r => bitLength(r.value)))
  const cols = v => v.toString(2).padStart(width, '0').split('')
  const bitCell = (b, j) => <Cell key={j} hot={b === '1'} style={{ minWidth: 22, padding: '2px 0' }}>{b}</Cell>
  return <div aria-label="Binary XOR" style={{ margin: '6px 0', overflowX: 'auto' }}>
    {rows.map((row, k) => <Row key={k} label={`${row.label} = ${row.value}`}>
      {cols(row.value).map(bitCell)}
    </Row>)}
    <Row label={`XOR = ${total}`}>
      {cols(total).map(bitCell)}
    </Row>
  </div>
}

// Shown only for short inputs. Longer inputs use the chip rows instead.
const SHORT = 8

function ProblemTask({ run }) {
  const { n, start } = run.input
  return <>
    <Row label="Formula">
      <Cell>start = {start}</Cell><Cell>+ 2 × i</Cell><Cell>for i = 0 … {n - 1}</Cell>
    </Row>
    <ValueRow run={run} label="The n values" />
  </>
}

function ProblemInputOutput({ run }) {
  const { n, start } = run.input
  return <>
    <Row label="Input">
      <Cell hot>n = {n}</Cell><Cell hot>start = {start}</Cell>
    </Row>
    <ValueRow run={run} label="Values built" />
    <Row label="Output">
      <output aria-label="Answer"><Cell hot>{run.result}</Cell></output>
    </Row>
  </>
}

function IntuitionNoArray({ run }) {
  const { n } = run.input
  const lastValue = lastFrame(run, 'value')
  const lastAcc = lastFrame(run, 'accumulate')
  const position = lastValue.snapshot.index
  return <>
    <Row label="Only the current value">
      <Indexed index={position}><Cell hot>{lastValue.snapshot.value}</Cell></Indexed>
    </Row>
    <Row label="Only the running result">
      <Cell hot>{lastAcc.snapshot.result}</Cell>
    </Row>
    <Row label="Positions not stored">
      {Array.from({ length: n }, (_, i) => i).filter(i => i !== position).map(i =>
        <Cell key={i} muted>{run.input.start + 2 * i}</Cell>)}
    </Row>
  </>
}

function IntuitionXorCancel({ run }) {
  const values = run.frames.filter(f => f.phase === 'value').map(f => f.snapshot.value)
  const a = values[0]
  const b = values[1] ?? values[0]
  return <>
    <p><small>The same value twice:</small></p>
    <BinaryTable rows={[{ label: 'first', value: a }, { label: 'same again', value: a }]} total={a ^ a} />
    <p><small>Two different values from this run:</small></p>
    <BinaryTable rows={[{ label: 'first', value: a }, { label: 'second', value: b }]} total={a ^ b} />
  </>
}

function IntuitionOrderFree({ run }) {
  const values = run.frames.filter(f => f.phase === 'value').map(f => f.snapshot.value)
  const reversed = [...values].reverse()
  const forward = runningXor(values)
  const backward = runningXor(reversed)
  const finalSame = forward.at(-1) === backward.at(-1)
  return <>
    <Chips label="Forward values" items={values} />
    <Chips label="Forward running" items={forward} />
    <Chips label="Reversed values" items={reversed} />
    <Chips label="Reversed running" items={backward} />
    <Row label="Final answer">
      <Cell hot={finalSame}>{forward.at(-1)}</Cell>
      <small>{finalSame ? 'both orders end at the same value' : 'orders differ'}</small>
    </Row>
  </>
}

function AltBuildArray({ run }) {
  const stored = run.frames.at(-1).snapshot.values
  return <>
    <Chips label="Pass 1: store all" items={stored} hotAt={() => true} />
    <Chips label="Pass 2: XOR each" items={stored} />
    <Row label="Extra memory">
      <Cell muted>{stored.length} stored numbers</Cell>
    </Row>
  </>
}

function AltBruteForce({ run }) {
  const { n } = run.input
  const reads = n * (n + 1) / 2
  return <>
    {Array.from({ length: n }, (_, i) => i).map(i => <Row key={i} label={`position ${i}`}>
      {Array.from({ length: n }, (_, j) => j).map(j =>
        <span key={j} aria-hidden="true" style={{
          width: 10, height: 12, borderRadius: 2, border: '1px solid var(--border)',
          background: j <= i ? 'var(--primary)' : 'var(--surface)',
        }} />)}
    </Row>)}
    <p><small>Each position re-reads the values before it. Total reads for n = {n}: {reads}.</small></p>
  </>
}

function AltClosedForm({ run }) {
  const values = run.frames.filter(f => f.phase === 'value').map(f => f.snapshot.value)
  const oddCount = values.filter(v => v % 2 === 1).length
  const lowBit = run.result & 1
  return <>
    <Chips label="Lowest bit of each value" items={values.map(v => v & 1)} hotAt={i => values[i] % 2 === 1} />
    <Row label="Odd values">
      <Cell hot>{oddCount}</Cell>
      <small>{oddCount % 2 === lowBit ? 'parity of this count equals the answer lowest bit' : 'check failed'}</small>
    </Row>
  </>
}

function SelectionRunningXor({ run }) {
  const folded = run.frames.filter(f => f.phase === 'accumulate').map(f => f.snapshot.result)
  return <>
    <Chips label="Accumulator after each value" items={folded} hotAt={i => i === folded.length - 1} />
    <Row label="Cost">
      <Cell hot>running XOR: one number of memory</Cell>
      <Cell muted>stored array: n numbers of memory</Cell>
    </Row>
  </>
}

// Edge scenes have their own fixed input, so they build their own run.
function EdgeScene({ edge }) {
  const edgeRun = buildTrace(edge.input)
  const values = edgeRun.frames.filter(f => f.phase === 'value').map(f => f.snapshot.value)
  return <>
    <Row label="Input">
      <Cell>n = {edge.input.n}</Cell><Cell>start = {edge.input.start}</Cell>
    </Row>
    <ValueRow run={edgeRun} label="Values" />
    {values.length <= SHORT ? <BinaryTable rows={values.map((v, i) => ({ label: `i=${i}`, value: v }))} total={edgeRun.result} /> : null}
    <Chips label="Running XOR" items={runningXor(values)} hotAt={i => i === values.length - 1} />
    <output aria-label="Answer">Answer: {edgeRun.result}</output>
  </>
}

// The four implementation scenes. Each shows the frame of its phase, from the walkthrough step when there is one.
const PHASE_OF = { 'impl-start': 'start', 'impl-value': 'value', 'impl-accumulate': 'accumulate', 'impl-done': 'done' }

function ImplScene({ id, run, step }) {
  const frame = step ?? lastFrame(run, PHASE_OF[id]) ?? run.frames[0]
  const snap = frame.snapshot
  if (id === 'impl-start') return <>
    <ValueRow run={run} snapshot={snap} label="Array" />
    <Row label="Accumulator">
      <Cell hot>result = {snap.result}</Cell>
    </Row>
  </>
  if (id === 'impl-value') {
    const value = snap.value
    return <>
      <ValueRow run={run} snapshot={snap} label="Array" />
      <BinaryTable rows={[{ label: 'result', value: snap.result }, { label: 'value', value }]} total={snap.result ^ value} />
    </>
  }
  if (id === 'impl-accumulate') {
    const value = snap.value
    const before = snap.result ^ value
    return <>
      <ValueRow run={run} snapshot={snap} label="Array" />
      <BinaryTable rows={[{ label: 'before', value: before }, { label: 'value', value }]} total={snap.result} />
    </>
  }
  // impl-done
  const values = run.frames.filter(f => f.phase === 'value').map(f => f.snapshot.value)
  return <>
    <ValueRow run={run} snapshot={snap} label="Array" />
    {values.length <= SHORT ? <BinaryTable rows={values.map((v, i) => ({ label: `i=${i}`, value: v }))} total={run.result} /> : null}
    <Row label="Return">
      <output aria-label="Answer"><Cell hot>{run.result}</Cell></output>
    </Row>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_BY_ID[id]
  if (edge) return <EdgeScene edge={edge} />
  if (PHASE_OF[id]) return <ImplScene id={id} run={run} step={beat?.step} />

  switch (id) {
    case 'problem-task': return <ProblemTask run={run} />
    case 'problem-input-output': return <ProblemInputOutput run={run} />
    case 'intuition-no-array': return <IntuitionNoArray run={run} />
    case 'intuition-xor-cancel': return <IntuitionXorCancel run={run} />
    case 'intuition-order-free': return <IntuitionOrderFree run={run} />
    case 'alt-build-array': return <AltBuildArray run={run} />
    case 'alt-brute-prefix': return <AltBruteForce run={run} />
    case 'alt-closed-form': return <AltClosedForm run={run} />
    case 'sel-running-xor': return <SelectionRunningXor run={run} />
    default: {
      // Walkthrough and any other scene: the same run, with the running XOR and the current step.
      const step = beat?.step
      const values = run.frames.filter(f => f.phase === 'value').map(f => f.snapshot.value)
      return <>
        <ValueRow run={run} snapshot={step?.snapshot} />
        <Chips label="Running XOR" items={runningXor(values)} hotAt={i => i === (step?.snapshot.index ?? -1)} />
        <output aria-label="Running result">Running result: {step ? step.snapshot.result : run.result}</output>
      </>
    }
  }
}
