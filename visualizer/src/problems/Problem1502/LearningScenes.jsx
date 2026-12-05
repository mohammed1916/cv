// Renders one guided beat. Each picture is drawn from the same sorted values and gaps the solver checks.
import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps }

const DEFAULT_ARR = [7, 1, 5, 9, 3]
const MATCH = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const MISMATCH = 'color-mix(in srgb, var(--primary) 45%, var(--surface2))'
const PLAIN = 'var(--surface)'
const NUMBER_LINE_SCENES = new Set(['negative-values', 'value-extremes', 'maximum-length'])
const IMPLEMENTATION = new Set(['set-up', 'sort-values', 'compare-gaps', 'report-answer'])

const sortedOf = values => [...values].sort((a, b) => a - b)
const gapsOf = sorted => sorted.slice(1).map((v, i) => v - sorted[i])
const permutations = values => values.length <= 1
  ? [values]
  : values.flatMap((v, i) => permutations([...values.slice(0, i), ...values.slice(i + 1)]).map(rest => [v, ...rest]))

// Gaps are checked up to and including the first one that differs from the step.
// current is the index of the value that ends the check (the mismatch), or -1 when every gap matches.
function checkFacts(sorted) {
  const step = sorted[1] - sorted[0]
  const bad = gapsOf(sorted).findIndex(g => g !== step)
  const lastChecked = bad === -1 ? sorted.length - 1 : bad + 1
  const checked = sorted.map((_, i) => i).filter(i => i >= 1 && i <= lastChecked)
  return { step, checked, current: bad === -1 ? -1 : bad + 1 }
}

const boxStyle = (background, strong) => ({
  minWidth: 46, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
  border: `${strong ? 2 : 1}px solid ${strong ? 'var(--text)' : 'var(--border)'}`, borderRadius: 6,
  background, color: 'var(--text)',
})

// One row of boxes. The outlined boxes are the pair currently being compared (current and current - 1).
function ValueRow({ label, values, tones = [], captions = [], current = -1 }) {
  return <div role="group" aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'flex-end', margin: '8px 0' }}>
    {values.map((value, i) => <div key={i} style={{ textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)' }}>
      <small style={{ display: 'block', minHeight: 16, color: 'var(--text-muted)' }}>{captions[i] ?? ''}</small>
      <div style={boxStyle(tones[i] ?? PLAIN, i === current || i === current - 1)}>{value}</div>
    </div>)}
  </div>
}

// Sorted values with the gap to the left of each box. Checked gaps are shaded by whether they match the step.
function GapRow({ label, values, step, checked = [], current = -1 }) {
  const captions = values.map((v, i) => (i === 0 ? '' : `gap ${v - values[i - 1]}`))
  const tones = values.map((v, i) => {
    if (!checked.includes(i)) return PLAIN
    return v - values[i - 1] === step ? MATCH : MISMATCH
  })
  return <ValueRow label={label} values={values} tones={tones} captions={captions} current={current} />
}

// Each sorted value against the target that the first gap predicts for its position.
function TargetRow({ sorted }) {
  const step = sorted[1] - sorted[0]
  const targets = sorted.map((_, i) => sorted[0] + i * step)
  return <ValueRow label="Sorted values against the targets from the first gap" values={sorted}
    tones={sorted.map((v, i) => (v === targets[i] ? MATCH : MISMATCH))}
    captions={targets.map(t => `target ${t}`)} current={1} />
}

// Every value a progression with this range could hold; each one is marked by whether the input contains it.
function CandidateRow({ values }) {
  const sorted = sortedOf(values)
  const n = sorted.length
  const span = sorted[n - 1] - sorted[0]
  if (span % (n - 1) !== 0) {
    return <p>The range {span} does not split into {n - 1} equal steps, so no progression can use these values.</p>
  }
  const step = span / (n - 1)
  const candidates = sorted.map((_, k) => sorted[0] + k * step)
  const present = new Set(sorted)
  return <ValueRow label={`Candidate progression with step ${step}`} values={candidates}
    tones={candidates.map(c => (present.has(c) ? MATCH : MISMATCH))}
    captions={candidates.map(c => (present.has(c) ? 'in input' : 'missing'))} />
}

// The values on a number line, so the spacing between them is visible.
function NumberLine({ values, label }) {
  const lo = Math.min(...values)
  const span = Math.max(...values) - lo || 1
  return <div role="group" aria-label={label} style={{ position: 'relative', height: 56, margin: '12px 24px 4px' }}>
    <div style={{ position: 'absolute', left: 0, right: 0, top: 6, height: 1, background: 'var(--border)' }} />
    {values.map((v, i) => <span key={i} style={{
      position: 'absolute', top: 0, left: `${((v - lo) / span) * 100}%`, transform: 'translateX(-50%)',
      textAlign: 'center', fontFamily: 'monospace', fontSize: 12, color: 'var(--text)',
    }}>
      <span style={{ display: 'block', width: 12, height: 12, margin: '0 auto 4px', borderRadius: 6, background: 'var(--primary)' }} />{v}
    </span>)}
  </div>
}

function Legend() {
  return <small>Outlined boxes are the pair being compared. Shaded gaps have been checked; one shade means the gap matches the required step, the other means it differs.</small>
}

function EdgeView({ id }) {
  const arr = EDGE_EXAMPLES[id].arr
  const sorted = sortedOf(arr)
  const { step, checked, current } = checkFacts(sorted)
  return <>
    <ValueRow label="Input order" values={arr} />
    <GapRow label="Sorted values with gaps" values={sorted} step={step} checked={checked} current={current} />
    {NUMBER_LINE_SCENES.has(id) && <NumberLine values={sorted} label="Sorted values on a number line" />}
    <p>Required gap: {step}. Answer: {String(current === -1)}.</p>
    <Legend />
  </>
}

function ImplementationView({ beat, run }) {
  const frame = beat.step
  const snap = frame.snapshot
  if (frame.kind === 'start') return <ValueRow label="Input order" values={run?.input?.arr ?? DEFAULT_ARR} />
  const sorted = snap.sorted
  if (frame.kind === 'sort') return <GapRow label="Sorted values" values={sorted} step={snap.step} current={snap.pos} />
  if (frame.kind === 'compare') {
    const checked = sorted.map((_, i) => i).filter(i => i >= 1 && i <= snap.pos)
    return <GapRow label="Gaps checked so far" values={sorted} step={snap.step} checked={checked} current={snap.pos} />
  }
  const facts = checkFacts(sorted)
  return <GapRow label="All gaps and where the check stops" values={sorted} step={snap.step} checked={facts.checked} current={facts.current} />
}

function sceneVisual(id, beat, run) {
  const arr = run?.input?.arr ?? DEFAULT_ARR
  if (IMPLEMENTATION.has(id)) return beat?.step ? <ImplementationView beat={beat} run={run} /> : null
  if (EDGE_EXAMPLES[id]) return <EdgeView id={id} />

  if (id === 'input-output') return <ValueRow label="Input values" values={arr} />
  if (id === 'expected-answer') {
    const answer = run?.result ?? checkFacts(sortedOf(arr)).current === -1
    return <>
      <ValueRow label="Input values" values={arr} />
      <p>Answer for this input: <output>{String(answer)}</output></p>
    </>
  }

  if (id === 'sorted-order-is-forced') {
    const given = EDGE_EXAMPLES['shuffled-input'].arr
    const sorted = sortedOf(given)
    return <>
      <ValueRow label="Values in the given order" values={given} />
      <GapRow label="The same values sorted" values={sorted} step={sorted[1] - sorted[0]} />
    </>
  }
  if (id === 'first-gap-sets-target') return <TargetRow sorted={sortedOf(EDGE_EXAMPLES['early-mismatch'].arr)} />
  if (id === 'one-mismatch-decides') return <TargetRow sorted={sortedOf(EDGE_EXAMPLES['late-mismatch'].arr)} />

  if (id === 'brute-force-orders') {
    return <ul style={{ listStyle: 'none', padding: 0 }}>
      {permutations([9, 3, 6]).map((order, i) => {
        const gaps = gapsOf(order)
        const works = gaps.every(g => g === gaps[0])
        return <li key={i}>
          <ValueRow label={`Order ${i + 1}`} values={order} />
          <p>{works ? 'Every gap is equal, so this order works.' : 'The gaps differ, so this order fails.'}</p>
        </li>
      })}
    </ul>
  }
  if (id === 'min-max-set') {
    return <>
      <p>Shuffled input:</p>
      <CandidateRow values={EDGE_EXAMPLES['shuffled-input'].arr} />
      <p>Early mismatch input:</p>
      <CandidateRow values={EDGE_EXAMPLES['early-mismatch'].arr} />
    </>
  }
  if (id === 'sort-then-gaps') {
    const sorted = sortedOf(arr)
    const { step, checked, current } = checkFacts(sorted)
    return <GapRow label="Sorted values with gaps" values={sorted} step={step} checked={checked} current={current} />
  }
  if (id === 'chosen-approach') {
    const sorted = sortedOf(arr)
    const { step, checked, current } = checkFacts(sorted)
    return <>
      <ol>
        <li>Sort the values.</li>
        <li>Read the first gap as the required step.</li>
        <li>Compare every later gap with that step.</li>
        <li>Report the answer.</li>
      </ol>
      <GapRow label="Sorted values with gaps" values={sorted} step={step} checked={checked} current={current} />
    </>
  }
  return null
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene?.id ?? ''
  return <>
    <p>{beat?.narration}</p>
    {sceneVisual(id, beat, run)}
  </>
}
