import { getLearningSteps, edgeExampleInputs } from './learningSteps'

export { getLearningSteps }

const cell = (active, extra = {}) => ({
  minWidth: 30, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
  border: '1px solid var(--border)', fontWeight: active ? 700 : 400,
  background: active ? 'var(--primary)' : 'var(--surface)', color: active ? 'var(--on-primary, #fff)' : 'var(--text)',
  ...extra,
})

// One bar per distinct value, as tall as its count. The value read on this beat is highlighted.
function CountBars({ counts, hot }) {
  const entries = Object.entries(counts)
  if (!entries.length) return <small>No values counted yet.</small>
  const max = Math.max(...entries.map(([, c]) => c))
  return <div aria-label="Count bars" style={{ display: 'flex', gap: 8, alignItems: 'flex-end', minHeight: 110 }}>
    {entries.map(([v, c]) => <div key={v} style={{ textAlign: 'center', fontFamily: 'monospace' }}>
      <div style={{ fontWeight: String(hot) === v ? 700 : 400 }}>{c}</div>
      <div style={{
        width: 28, height: 12 + c * (80 / max), borderRadius: 4,
        background: String(hot) === v ? 'var(--primary)' : 'var(--surface)', border: '1px solid var(--border)',
      }} />
      <div>{v}</div>
    </div>)}
  </div>
}

// The distinct values in their sorted order, each with its count. Earlier chips are rarer or, on ties, larger.
function OrderChips({ order, counts, hot }) {
  return <div aria-label="Sorted order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {order.map((v, i) => <span key={v} style={cell(v === hot)}>
      {i + 1}. {v} <small>x{counts[v]}</small>
    </span>)}
  </div>
}

// The output built so far, grouped into one block per value so copies stay together.
function OutputBlocks({ out }) {
  if (!out?.length) return <small>Output is still empty.</small>
  const blocks = []
  for (const v of out) {
    const last = blocks[blocks.length - 1]
    if (last && last.v === v) last.n++
    else blocks.push({ v, n: 1 })
  }
  return <div aria-label="Output blocks" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {blocks.map((b, i) => <span key={i} style={{ ...cell(i === blocks.length - 1), display: 'inline-flex', gap: 2 }}>
      {Array.from({ length: b.n }, (_, k) => <span key={k}>{b.v}</span>)}
    </span>)}
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const step = beat?.step
  const snap = step?.snapshot
  const counts = snap?.counts
  const edgeInput = edgeExampleInputs[scene.id]

  // The value read on a count beat is the input at that frame's index. Later beats highlight the value they just wrote.
  const readValue = step?.phase === 'count' && step.index >= 0 ? run?.input[step.index] : undefined
  const writtenValue = step?.phase === 'expand' ? snap?.out?.at(-1) : undefined

  return <div style={{ display: 'grid', gap: 10 }}>
    {beat?.narration && <p>{beat.narration}</p>}
    {edgeInput && <p><code>Example input: {edgeInput}</code></p>}
    {!edgeInput && run && <p><code>Input: [{run.input.join(',')}]</code></p>}

    {step?.phase === 'count' && run && <>
      <div aria-label="Input numbers" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
        {run.input.map((x, i) => <span key={i} style={cell(i === step.index)}>{x}</span>)}
      </div>
      <CountBars counts={counts} hot={readValue} />
    </>}

    {step?.phase === 'order' && <OrderChips order={snap.order} counts={counts} />}

    {step?.phase === 'expand' && <>
      <OrderChips order={snap.order} counts={counts} hot={writtenValue} />
      <OutputBlocks out={snap.out} />
    </>}

    {step?.phase === 'done' && <OutputBlocks out={snap.out} />}

    {!step && counts && <CountBars counts={counts} />}
  </div>
}
