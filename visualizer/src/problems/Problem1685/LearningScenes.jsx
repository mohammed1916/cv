// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, edgeExamples } from './learningSteps'
import { buildTrace } from './algorithm'

export { getLearningSteps }

// Example values shown for each edge scene; other scenes show the current run's input.
const EDGE_INPUT = {
  'edge-one-value': edgeExamples.single,
  'edge-all-equal': edgeExamples.allEqual,
  'edge-two-extremes': edgeExamples.twoExtremes,
  'edge-negative-duplicates': edgeExamples.negativeDuplicates,
}

const tile = (state) => ({
  minWidth: 48, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace', borderRadius: 8,
  border: `2px solid ${state === 'current' ? 'var(--primary)' : 'var(--border)'}`,
  background: state === 'below' ? 'var(--surface2)' : state === 'current' ? 'var(--primary)' : 'var(--surface)',
  color: state === 'current' ? 'var(--on-primary, #fff)' : 'var(--text)',
})

// The sorted values with the current index highlighted. Values left of it are shaded, values right of it are plain.
function SplitRow({ values, index = null }) {
  return <div role="img" aria-label="Sorted values split at the current index" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {values.map((v, i) => <div key={i} data-index={i} style={tile(i === index ? 'current' : index !== null && i < index ? 'below' : 'above')}>
      <div>{v}</div><small>{i}</small>
    </div>)}
  </div>
}

// Values on a number line. The two ends of the current gap are marked, so the distance is visible.
function NumberLine({ values, from = null, to = null }) {
  const lo = Math.min(...values), hi = Math.max(...values)
  const span = hi - lo || 1
  const pos = v => `${((v - lo) / span) * 100}%`
  return <div role="img" aria-label="Values on a number line" style={{ position: 'relative', height: 44, margin: '12px 8px 24px' }}>
    <div style={{ position: 'absolute', top: 20, left: 0, right: 0, height: 2, background: 'var(--border)' }} />
    {from !== null && to !== null && <div style={{ position: 'absolute', top: 16, left: pos(Math.min(from, to)), width: `${(Math.abs(to - from) / span) * 100}%`, height: 10, background: 'var(--primary)', opacity: 0.35 }} />}
    {values.map((v, i) => <div key={i} data-index={i} style={{ position: 'absolute', left: pos(v), transform: 'translateX(-50%)', top: 0, fontFamily: 'monospace', fontSize: 12, textAlign: 'center' }}>
      <div style={{ width: 10, height: 10, margin: '14px auto 0', borderRadius: 5, background: v === from || v === to ? 'var(--primary)' : 'var(--text)' }} />
      <div>{v}</div>
    </div>)}
  </div>
}

// Shows the answer table for an array and marks the current index.
function AnswerTable({ values, index = null }) {
  const answers = buildTrace(values).result
  return <table aria-label="Answers per index" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <tbody>
      <tr><th scope="row">index</th>{values.map((_, i) => <td key={i} style={{ padding: '2px 8px', fontWeight: i === index ? 700 : 400 }}>{i}</td>)}</tr>
      <tr><th scope="row">value</th>{values.map((v, i) => <td key={i} style={{ padding: '2px 8px', fontWeight: i === index ? 700 : 400 }}>{v}</td>)}</tr>
      <tr><th scope="row">answer</th>{answers.map((a, i) => <td key={i} style={{ padding: '2px 8px', fontWeight: i === index ? 700 : 400 }}>{a}</td>)}</tr>
    </tbody>
  </table>
}

// Every pair difference, as a grid. Used by the all-pairs alternative.
function PairGrid({ values, row = null }) {
  return <table aria-label="Pairwise distances" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0', fontSize: 12 }}>
    <tbody>
      {values.map((a, i) => <tr key={i} style={{ background: i === row ? 'var(--surface2)' : 'transparent' }}>
        {values.map((b, j) => <td key={j} style={{ padding: '2px 5px', border: '1px solid var(--border)' }}>{Math.abs(a - b)}</td>)}
      </tr>)}
    </tbody>
  </table>
}

// Splits the work into the two sides at one index: the left side is the sum of values before it, the right side is the sum after it.
function SideSums({ step }) {
  const s = step.snapshot
  return <table aria-label="Split sums at this index" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', margin: '8px 0' }}>
    <tbody>
      <tr><th scope="row">current value</th><td>{s.value}</td></tr>
      <tr><th scope="row">left side</th><td>{s.below} value{s.below === 1 ? '' : 's'}, sum {s.before}</td></tr>
      <tr><th scope="row">right side</th><td>{s.above} value{s.above === 1 ? '' : 's'}, sum {s.after}</td></tr>
      {s.answer !== undefined && <tr><th scope="row">left gap</th><td>{s.value} × {s.below} − {s.before} = {s.leftGap}</td></tr>}
      {s.answer !== undefined && <tr><th scope="row">right gap</th><td>{s.after} − {s.value} × {s.above} = {s.rightGap}</td></tr>}
    </tbody>
  </table>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const values = EDGE_INPUT[scene.id] ?? (scene.id === 'problem-input' || scene.id.startsWith('req-') ? run?.input : null)
  const isEdge = scene.id in EDGE_INPUT
  const edgeValues = EDGE_INPUT[scene.id]
  const isImpl = scene.id.startsWith('impl-')

  // Implementation scenes draw one picture per frame, so each beat shows its own index.
  const implVisual = step => {
    const index = step.snapshot.index
    return <>
      <SplitRow values={run.input} index={index} />
      {index !== null && step.phase !== 'move' && <SideSums step={step} />}
      <p style={{ fontFamily: 'monospace', margin: 0 }}>Answers so far: [{step.snapshot.result.join(', ')}]</p>
    </>
  }

  let visual = null
  if (isImpl) {
    return <div style={{ display: 'grid', gap: 8 }}>
      {beats.map((beat, k) => <div key={k} style={{ display: 'grid', gap: 6 }}>
        {implVisual(beat.step)}
        <p style={{ margin: 0 }}>{beat.narration}</p>
      </div>)}
    </div>
  } else if (scene.id === 'req-absolute-gap' && run?.input?.length) {
    visual = <NumberLine values={run.input} from={run.input[0]} to={run.input[run.input.length - 1]} />
  } else if (scene.id === 'req-self-zero' && run?.input?.length) {
    visual = <NumberLine values={run.input} from={run.input[0]} to={run.input[0]} />
  } else if (scene.id === 'alt-all-pairs' && run?.input?.length) {
    visual = <PairGrid values={run.input} />
  } else if (scene.id === 'alt-rescan-split' && run?.input?.length) {
    visual = <SplitRow values={run.input} index={Math.floor(run.input.length / 2)} />
  } else if (scene.id === 'expected-answer' && run?.input?.length) {
    visual = <AnswerTable values={run.input} />
  } else if (isEdge && edgeValues) {
    visual = <>
      <SplitRow values={edgeValues} />
      <AnswerTable values={edgeValues} />
    </>
  } else if (scene.id === 'intuition-split' && run?.input?.length) {
    visual = <SplitRow values={run.input} index={Math.floor(run.input.length / 2)} />
  }

  return <div style={{ display: 'grid', gap: 8 }}>
    {!visual && values && <div className="guided-learning__pieces">
      {values.map((v, i) => <span key={i} className="guided-learning__piece" data-index={i}>{v}</span>)}
    </div>}
    {visual}
    {beats.map((beat, k) => <p key={k} style={{ margin: 0 }}>{beat.narration}</p>)}
  </div>
}
