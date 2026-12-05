import { buildTrace } from './algorithm.js'
import { edgeExamples } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

// Authored fallback for scenes opened before a run exists. It is not taken from a problem statement.
const DEMO = [3, -1, 4, 1, -5, 9]
const SHOWN = 8

// Pictures show at most eight input values so they stay readable; the full run is in the walkthrough.
function sampleOf(run) {
  const input = run?.input?.length ? run.input : DEMO
  const values = input.slice(0, SHOWN)
  return { values, sums: buildTrace(values).result, extra: input.length - values.length }
}

function cellStyle(hot, dim) {
  return {
    minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
    border: '1px solid var(--border)', fontWeight: hot ? 700 : 400, opacity: dim ? 0.4 : 1,
    background: hot ? 'var(--primary)' : 'var(--surface)', color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
  }
}

// One labelled row of values. isHot and isDim pick cells by index.
function Cells({ label, values, isHot = () => false, isDim = () => false }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '6px 0' }}>
    <small style={{ minWidth: 120, flexShrink: 0 }}>{label}</small>
    {values.map((value, i) => <span key={i} style={cellStyle(isHot(i), isDim(i))}>{value}</span>)}
  </div>
}

// The input row above the answer row, so each answer sits under the value it consumed.
function Pairs({ values, sums, isHot, isDim }) {
  return <>
    <Cells label="Input" values={values} isHot={isHot} isDim={isDim} />
    <Cells label="Answer" values={sums} isHot={isHot} isDim={isDim} />
  </>
}

// Running sums drawn as bars around a zero line, so values below zero hang under the line.
function Bars({ values, label }) {
  const max = Math.max(1, ...values.map(v => Math.abs(v)))
  return <figure aria-label={label} style={{ margin: '8px 0' }}>
    <div style={{ position: 'relative', height: 100, display: 'flex', gap: 2 }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: '50%', borderTop: '1px solid var(--text)' }} />
      {values.map((v, i) => <div key={i} style={{ flex: 1, position: 'relative', minWidth: 2 }}>
        <div style={{
          position: 'absolute', left: 0, right: 0,
          bottom: v >= 0 ? '50%' : undefined, top: v < 0 ? '50%' : undefined,
          height: `${(Math.abs(v) / max) * 50}%`,
          background: v < 0 ? 'var(--border)' : 'var(--primary)',
        }} />
      </div>)}
    </div>
    <figcaption><small>Running sums as bars. The line is zero; bars above it are positive and bars below it are negative.</small></figcaption>
  </figure>
}

function TotalBox({ total }) {
  return <div aria-label="Running total" style={{
    display: 'inline-flex', gap: 6, alignItems: 'center', border: '1px solid var(--border)', borderRadius: 6,
    padding: '4px 10px', background: 'var(--surface)', color: 'var(--text)', margin: '6px 0',
  }}>
    <span>Running total</span><strong style={{ fontFamily: 'monospace' }}>{total}</strong>
  </div>
}

// Scale from zero to the longest allowed array, with the empty array marked as rejected.
function LengthRule() {
  return <figure aria-label="Allowed lengths" style={{ margin: '8px 0' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={cellStyle(true, false)}>[ ]</span>
      <span><small>0 values: rejected</small></span>
    </div>
    <div style={{ position: 'relative', height: 12, borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', margin: '8px 0' }}>
      <div style={{ position: 'absolute', left: '0.5%', right: 0, top: 0, bottom: 0, borderRadius: 6, background: 'var(--primary)', opacity: 0.35 }} />
    </div>
    <figcaption><small>Allowed: 1 to 200 values. The scale runs from 0 to 200.</small></figcaption>
  </figure>
}

// Requirement scenes: the fixed example from edgeExamples is run through the real solver.
function EdgeVisual({ id, values }) {
  if (id === 'edge-empty-rejected') return <LengthRule />
  const sums = buildTrace(values).result
  return <>
    {values.length <= SHOWN && <Pairs values={values} sums={sums} />}
    <Bars values={sums} label={`Running sums for ${values.length} values`} />
    <p><small>{values.length} values; the last answer is {sums.at(-1)}.</small></p>
  </>
}

// Text-based concept scenes, drawn from the current run when one exists.
function SampleVisual({ id, values, sums, extra }) {
  const n = values.length
  const k = Math.max(1, n - 1)
  const note = extra > 0 && <p><small>First {SHOWN} of {n + extra} values shown.</small></p>

  if (id === 'input-output' || id === 'output-length') return <>
    <Pairs values={values} sums={sums} />
    <p><small>{n} input values produce {sums.length} answers.</small></p>{note}
  </>

  if (id === 'expected-output') return <>
    {values.slice(0, 3).map((_, k) => <Cells key={k} label={`Answer ${k} = ${sums[k]}`} values={values}
      isHot={j => j <= k} isDim={j => j > k} />)}
    <p><small>Each answer highlights every input from the start up to its own position.</small></p>{note}
  </>

  if (id === 'intuition-running-total') return <>
    <Pairs values={values} sums={sums} isHot={j => j === n - 1} />
    <TotalBox total={sums.at(-1)} />{note}
  </>

  if (id === 'intuition-reuse-previous') return n >= 2 ? <>
    <Cells label="Earlier values, already summed" values={values} isHot={j => j === k} isDim={j => j < k} />
    <p><small>Previous answer {sums[k - 1]} + next value {values[k]} = new answer {sums[k]}.</small></p>{note}
  </> : <p><small>With one value there is no previous answer to reuse.</small></p>

  if (id === 'intuition-one-pass') return <>
    {values.map((_, visit) => <Cells key={visit} label={`Visit ${visit}`} values={values}
      isHot={j => j === visit} isDim={j => j > visit} />)}
    <p><small>The loop moves left to right once, and each visit touches one new position.</small></p>{note}
  </>

  if (id === 'alt-recompute') return <>
    {values.map((_, i) => <Cells key={i} label={`Sum 0 to ${i} = ${sums[i]}`} values={values}
      isHot={j => j <= i} isDim={j => j > i} />)}
    <p><small>Summing 0 to {n - 1} from scratch takes {n * (n - 1) / 2} additions in total, against {n} with a running total.</small></p>{note}
  </>

  if (id === 'alt-in-place') return <>
    <Cells label="Input before" values={values} />
    <Cells label="Input after overwrite" values={sums} />
    <p><small>The caller’s values are gone once the sums overwrite them.</small></p>{note}
  </>

  if (id === 'alt-recursive') return <>
    <ol aria-label="Nested calls" style={{ listStyle: 'none', padding: 0, margin: '6px 0' }}>
      {values.map((v, j) => <li key={j} style={{ marginLeft: j * 12, fontFamily: 'monospace' }}>
        {j === 0 ? `answer 0 = ${v}` : `answer ${j} = answer ${j - 1} + ${v} = ${sums[j]}`}
      </li>)}
    </ol>
    <p><small>Each level waits for the one before it, so {n} values need {n} nested calls.</small></p>{note}
  </>

  if (id === 'choose-running-total') return <>
    <Cells label="Input, untouched" values={values} />
    <Cells label="Answer" values={sums} />
    <p><small>Running total: {n} additions. Recomputing each prefix: {n * (n - 1) / 2} additions.</small></p>{note}
  </>

  return null
}

// Implementation scenes: one trace frame, drawn from the snapshot it stores.
function StepVisual({ step, run }) {
  const s = step.snapshot
  const input = run.input
  const sums = input.map((_, i) => (i < s.result.length ? s.result[i] : '·'))
  return <>
    <Cells label="Input" values={input} isHot={i => s.index >= 0 && i === s.index}
      isDim={i => s.index >= 0 && i > s.index} />
    <Cells label="Answer" values={sums} isHot={i => s.index >= 0 && i === s.index && i < s.result.length}
      isDim={i => i >= s.result.length} />
    <TotalBox total={s.total} />
    <p><small>Stored positions: {s.result.length} of {input.length}.</small></p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step) return <>
    <p role="status">{beat.narration}</p>
    <StepVisual step={beat.step} run={run} />
  </>

  const narration = beat?.narration ?? scene.title

  if (edgeExamples[scene.id] !== undefined) return <>
    <p>{narration}</p>
    <EdgeVisual id={scene.id} values={edgeExamples[scene.id]} />
  </>

  const { values, sums, extra } = sampleOf(run)
  return <>
    <p>{narration}</p>
    <SampleVisual id={scene.id} values={values} sums={sums} extra={extra} />
  </>
}
