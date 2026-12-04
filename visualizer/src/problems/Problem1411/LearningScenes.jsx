// Scenes for the guided story. Text scenes show their narration and a small picture; implementation scenes show the trace frame.
import { edgeExamples, getLearningSteps, TEXT } from './learningSteps.js'

export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// The two shapes a row can take, drawn as letter strips.
function Shapes() {
  return <div style={{ display: 'grid', gap: 6, color: 'var(--text)' }}>
    {[['ABA', ['A', 'B', 'A']], ['ABC', ['A', 'B', 'C']]].map(([label, letters]) => <div key={label} aria-label={label} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
      <small style={{ width: 40 }}>{label}</small>{letters.map((l, i) => <span key={i} style={chip}>{l}</span>)}
    </div>)}
  </div>
}

// A small table for the two fixed edge examples, so the scene shows the numbers its text states.
function EdgeTable({ rows }) {
  return <table aria-label="Worked small example" style={{ borderCollapse: 'collapse', color: 'var(--text)', fontFamily: 'monospace' }}>
    <thead><tr><th style={chip}>rows</th><th style={chip}>ABA rows</th><th style={chip}>ABC rows</th><th style={chip}>answer</th></tr></thead>
    <tbody>{rows.map(r => <tr key={r.rows}><td style={chip}>{r.rows}</td><td style={chip}>{r.aba}</td><td style={chip}>{r.abc}</td><td style={chip}>{r.answer}</td></tr>)}</tbody>
  </table>
}

// The totals a frame leaves behind, read straight from its snapshot.
function FrameState({ step }) {
  const s = step.snapshot ?? {}
  return <div style={{ display: 'grid', gap: 6, color: 'var(--text)' }}>
    <p><strong>{step.message}</strong></p>
    <table aria-label="Row totals" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
      <thead><tr><th style={chip}>row</th><th style={chip}>ABA</th><th style={chip}>ABC</th></tr></thead>
      <tbody><tr><td style={chip}>{s.row}</td><td style={chip}>{s.aba}</td><td style={chip}>{s.abc}</td></tr></tbody>
    </table>
    {s.total !== undefined && <output aria-label="Total">{`Total: ${s.total}`}</output>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const step = beat?.step
  const paragraphs = (beat?.narration ?? TEXT[id] ?? scene.title).split(/(?<=\.)\s+/)

  if (step) return <>
    <p role="status">{step.why}</p>
    <FrameState step={step} />
  </>

  return <>
    {paragraphs.map((p, i) => <p key={i}>{p}</p>)}
    {id === 'row-patterns' && <Shapes />}
    {id === 'edge-one-row' && <EdgeTable rows={[{ rows: edgeExamples.oneRow, aba: 6, abc: 6, answer: edgeExamples.oneRowAnswer }]} />}
    {id === 'edge-one-transition' && <EdgeTable rows={[
      { rows: 1, aba: 6, abc: 6, answer: 12 },
      { rows: edgeExamples.oneTransition, aba: 30, abc: 24, answer: edgeExamples.oneTransitionAnswer },
    ]} />}
    {id === 'edge-first-wrap' && run && <output aria-label="Wrap row">{`First row past the modulus: ${edgeExamples.wrapRow}`}</output>}
    {id === 'transition-counts' && <Shapes />}
  </>
}
