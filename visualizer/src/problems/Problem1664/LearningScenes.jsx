// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { EDGE_EXAMPLES, PHASE_OF_SCENE } from './learningSteps.js'
import { buildTrace } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

// One array cell. Even and odd positions use different backgrounds, so parity is visible at a glance.
function Cell({ value, index, parity = index % 2, current = false, dropped = false, flipped = false, fair = false }) {
  const isEven = parity === 0
  return <span aria-label={`index ${index}, value ${value}, ${isEven ? 'even' : 'odd'} position${dropped ? ', deleted' : ''}`} style={{
    display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 52,
    padding: '4px 6px', borderRadius: 6, fontFamily: 'monospace',
    border: `${current || fair ? 2 : 1}px solid ${current ? 'var(--primary)' : fair ? 'var(--success, #2a7d46)' : 'var(--border)'}`,
    background: isEven ? 'var(--surface)' : 'var(--surface-alt, #eef4ff)',
    color: 'var(--text)', opacity: dropped ? 0.4 : 1, textDecoration: dropped ? 'line-through' : 'none',
  }}>
    <small>{index}{flipped ? ' (flipped)' : ''}</small>
    <strong>{value}</strong>
    <small>{dropped ? 'deleted' : isEven ? 'even' : 'odd'}</small>
  </span>
}

function Row({ values, cellProps = () => ({}), label = 'Array cells' }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 4, margin: '8px 0' }}>
    {values.map((value, i) => <Cell key={i} value={value} index={i} {...cellProps(i)} />)}
  </div>
}

// The array after deleting index `at`. Values left of `at` keep their parity. Values right of it move one place left, so their parity flips.
function AfterDelete({ values, at }) {
  const rest = values.filter((_, j) => j !== at)
  const cellProps = j => ({ parity: j % 2, flipped: j >= at })
  return <>
    <p>After deleting index {at}, the remaining values are re-numbered from 0.</p>
    <Row values={rest} cellProps={cellProps} label="Array after deletion" />
  </>
}

// Sums of the new array after deleting index `at`, computed the same way as the code.
function deletionSums(values, at) {
  let newEven = 0
  let newOdd = 0
  values.filter((_, j) => j !== at).forEach((value, j) => { if (j % 2 === 0) newEven += value; else newOdd += value })
  return { newEven, newOdd }
}

function SumLine({ newEven, newOdd }) {
  return <p>New even-index sum <output>{newEven}</output>, new odd-index sum <output>{newOdd}</output>{newEven === newOdd ? ', so the deletion is fair.' : ', so the deletion is not fair.'}</p>
}

// Two totals as two bars, so the even and odd sums can be compared by length.
function TotalBars({ evenTotal, oddTotal }) {
  const max = Math.max(evenTotal, oddTotal, 1)
  const bar = (label, value) => <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
    <span style={{ width: 90 }}>{label}</span>
    <span aria-hidden="true" style={{ display: 'inline-block', height: 10, width: `${Math.round((value / max) * 200)}px`, background: 'var(--primary)', borderRadius: 4 }} />
    <output>{value}</output>
  </div>
  return <div aria-label="Even and odd totals">{bar('Even indices', evenTotal)}{bar('Odd indices', oddTotal)}</div>
}

const EDGE_KEY = { 'edge-single-value': 'single', 'edge-uniform-odd': 'uniformOdd', 'edge-no-fair': 'noFair' }

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const values = run.input
  const n = values.length
  const phase = PHASE_OF_SCENE[id]

  if (phase) {
    const frames = run.frames.filter(frame => frame.phase === phase)
    if (!frames.length) return <p>No step in this phase for this input.</p>
    if (phase === 'start') {
      const { evenTotal, oddTotal } = frames[0].snapshot
      return <>
        <Row values={values} />
        <TotalBars evenTotal={evenTotal} oddTotal={oddTotal} />
        {frames.map((frame, k) => <p role="status" key={k}>{frame.message}</p>)}
      </>
    }
    if (phase === 'done') {
      const fairIndices = new Set(run.frames.filter(f => f.phase === 'decide' && f.snapshot.fair).map(f => f.snapshot.index))
      return <>
        <Row values={values} cellProps={i => ({ fair: fairIndices.has(i) })} label="Fair deletions" />
        {frames.map((frame, k) => <p role="status" key={k}>{frame.message}</p>)}
      </>
    }
    // scan and decide: one deletion per frame, drawn with the sums that frame computed.
    return <>
      {frames.map((frame, k) => {
        const i = frame.snapshot.index
        return <div key={k}>
          <Row values={values} cellProps={j => ({ current: j === i, dropped: j === i, flipped: j > i })} label="Deletion under test" />
          {phase === 'scan' && <p role="status">{frame.message}</p>}
          {phase === 'decide' && <>
            <p>Even-index sum <output>{frame.snapshot.newEven}</output>, odd-index sum <output>{frame.snapshot.newOdd}</output>.</p>
            <p role="status">{frame.message}</p>
          </>}
        </div>
      })}
    </>
  }

  if (id === 'input-output') {
    const evenTotal = run.frames[0].snapshot.evenTotal
    const oddTotal = run.frames[0].snapshot.oddTotal
    return <>
      <p>The array has {n} values. The result is one count of fair deletions.</p>
      <Row values={values} />
      <TotalBars evenTotal={evenTotal} oddTotal={oddTotal} />
      <p>The count is {run.result}.</p>
    </>
  }

  if (id === 'expected-count') return <>
    <p>Each index is tested as one deletion. Counting the fair ones gives {run.result} for this input.</p>
    <Row values={values} cellProps={() => ({})} />
  </>

  if (id === 'req-parity-shift') {
    const at = Math.min(1, n - 1)
    return <>
      <p>Deleting index {at} moves every later value one place left, so its parity flips.</p>
      <Row values={values} cellProps={i => ({ current: i === at, dropped: i === at, flipped: i > at })} />
      <AfterDelete values={values} at={at} />
    </>
  }

  if (id === 'req-prefix-suffix' || id === 'intuition-flip-right-side') {
    const at = Math.min(2, n - 1)
    const left = values.slice(0, at)
    const right = values.slice(at + 1)
    const leftEven = left.filter((_, j) => j % 2 === 0).reduce((s, v) => s + v, 0)
    const leftOdd = left.filter((_, j) => j % 2 === 1).reduce((s, v) => s + v, 0)
    const rightOddOriginal = right.filter((_, j) => (j + at + 1) % 2 === 1).reduce((s, v) => s + v, 0)
    const rightEvenOriginal = right.reduce((s, v) => s + v, 0) - rightOddOriginal
    return <>
      <p>Left of index {at} keeps its parity. Right of index {at} flips it.</p>
      <Row values={values} cellProps={i => ({ current: i === at, dropped: i === at, flipped: i > at })} />
      <p>Left sums: even <output>{leftEven}</output>, odd <output>{leftOdd}</output>. Right values that were odd now sit at even positions, worth <output>{rightOddOriginal}</output>. Right values that were even now sit at odd positions, worth <output>{rightEvenOriginal}</output>.</p>
      <SumLine {...deletionSums(values, at)} />
    </>
  }

  if (id === 'req-equal-sums') {
    const scan = run.frames.find(f => f.phase === 'scan')
    const at = scan ? scan.snapshot.index : 0
    const sums = deletionSums(values, at)
    return <>
      <p>A fair deletion needs the new even-index sum and new odd-index sum to match. Here is index {at}.</p>
      <Row values={values} cellProps={i => ({ current: i === at, dropped: i === at, flipped: i > at })} />
      <AfterDelete values={values} at={at} />
      <SumLine {...sums} />
    </>
  }

  if (id === 'req-count-each-index') {
    const fairIndices = new Set(run.frames.filter(f => f.phase === 'decide' && f.snapshot.fair).map(f => f.snapshot.index))
    return <>
      <p>Every index is a separate candidate. Fair indices are outlined, and the count is {run.result}.</p>
      <Row values={values} cellProps={i => ({ fair: fairIndices.has(i) })} label="Fair candidates" />
    </>
  }

  if (id === 'req-value-range') return <>
    <p>Accepted input: a JSON array of 1 to 20 whole numbers, each from 1 to 100.</p>
    <Row values={values} label="Current input" />
  </>

  if (EDGE_KEY[id]) {
    const example = EDGE_EXAMPLES[EDGE_KEY[id]]
    const arr = example.input
    const evenTotal = arr.filter((_, j) => j % 2 === 0).reduce((s, v) => s + v, 0)
    const oddTotal = arr.reduce((s, v) => s + v, 0) - evenTotal
    return <>
      <p>Example: {example.label}, values {JSON.stringify(arr)}.</p>
      <Row values={arr} label="Edge example" />
      <TotalBars evenTotal={evenTotal} oddTotal={oddTotal} />
      <p>The count for this example is {buildTrace(arr).result}.</p>
    </>
  }

  if (id === 'intuition-totals-once') {
    const { evenTotal, oddTotal } = run.frames[0].snapshot
    return <>
      <p>The two totals come from one pass over the array. They are reused for every deletion.</p>
      <TotalBars evenTotal={evenTotal} oddTotal={oddTotal} />
    </>
  }

  if (id === 'intuition-running-sums') {
    let leftEven = 0
    let leftOdd = 0
    return <>
      <p>Before each index, the running sums hold the values already passed, one per parity.</p>
      <ol>{values.map((value, i) => {
        const line = <li key={i}>Index {i} (value {value}): left even {leftEven}, left odd {leftOdd}.</li>
        if (i % 2 === 0) leftEven += value; else leftOdd += value
        return line
      })}</ol>
    </>
  }

  if (id === 'chosen-running-totals' || id.startsWith('alt-')) {
    // Work bars: a full rebuild per deletion grows as n*n, the running method as n.
    const rebuild = n * n
    const running = n
    const max = Math.max(rebuild, running)
    const bar = (label, value) => <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
      <span style={{ width: 150 }}>{label}</span>
      <span aria-hidden="true" style={{ display: 'inline-block', height: 10, width: `${Math.round((value / max) * 200)}px`, background: 'var(--primary)', borderRadius: 4 }} />
      <output>{value}</output>
    </div>
    return <>
      <p>For {n} values, the rebuild method does about {rebuild} element visits, and the running method does {running}.</p>
      <div aria-label="Work comparison">
        {bar('Rebuild per deletion', rebuild)}
        {bar('Running sums', running)}
      </div>
    </>
  }

  return <>
    <Row values={values} />
    <p>Count so far: {run.result}.</p>
  </>
}
