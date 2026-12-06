// Scenes for the guided story. Every picture is drawn from the same trace run the walkthrough uses.
import { edgeExamples, getLearningSteps, runFor } from './learningSteps.js'

export { getLearningSteps }

const VOWELS = 'aeiouAEIOU'

// The string as cells. A divider marks the middle, a pointer marks the index being read, and vowels are bold.
function Cells({ text, active = -1, half }) {
  return <div aria-label="String cells" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0', alignItems: 'flex-end' }}>
    {[...text].map((ch, i) => {
      const right = i >= half
      const hot = i === active
      const vowel = VOWELS.includes(ch)
      return <span key={i} style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', marginLeft: i === half ? 10 : 0, borderLeft: i === half ? '2px dashed var(--border)' : 'none', paddingLeft: i === half ? 8 : 0 }}>
        <span style={{
          minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
          border: '1px solid var(--border)', fontWeight: vowel ? 700 : 400,
          background: hot ? 'var(--primary)' : right ? 'var(--surface-alt, var(--surface))' : 'var(--surface)',
          color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        }}>{ch}</span>
        <small aria-hidden="true" style={{ fontSize: 10, minHeight: 12 }}>{hot ? '^' : ''}</small>
      </span>
    })}
  </div>
}

// Two named counters, one per half. The counter being updated is highlighted.
function Counters({ a, b, focus }) {
  const tile = (label, value, on) => <span aria-label={`${label} count`} style={{
    display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 110, padding: '6px 10px', borderRadius: 8,
    border: '1px solid var(--border)', background: on ? 'var(--primary)' : 'var(--surface)', color: on ? 'var(--on-primary, #fff)' : 'var(--text)',
  }}><small>{label}</small><strong style={{ fontSize: 20 }}>{value}</strong></span>
  return <div style={{ display: 'flex', gap: 10, margin: '8px 0', flexWrap: 'wrap' }}>
    {tile('Left vowels (a)', a, focus === 'left')}
    {tile('Right vowels (b)', b, focus === 'right')}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const half = run.input.length / 2
  if (id === 'split') {
    const frame = run.frames.find(f => f.phase === 'split')
    return <><p role="status">{frame?.message}</p>
      <Cells text={run.input} half={half} />
      <Counters a={0} b={0} /></>
  }
  if (id === 'left' || id === 'right') {
    const frames = run.frames.filter(f => f.phase === id)
    const last = frames.at(-1)
    const snap = last?.snapshot ?? { a: 0, b: 0 }
    return <><p role="status">{last?.message}</p>
      <Cells text={run.input} half={half} active={last?.index ?? -1} />
      <Counters a={snap.a} b={id === 'right' ? snap.b : 0} focus={id} /></>
  }
  if (id === 'done') {
    const last = run.frames.at(-1)
    return <><p role="status">{last.message}</p>
      <Cells text={run.input} half={half} />
      <Counters a={last.snapshot.a} b={last.snapshot.b} />
      <p>{last.result ? 'Equal totals: true.' : 'Different totals: false.'}</p></>
  }
  if (edgeExamples[id]) {
    const edge = runFor(edgeExamples[id])
    const last = edge.frames.at(-1)
    return <><p>Example input: {edgeExamples[id]}</p>
      <Cells text={edge.input} half={edge.input.length / 2} />
      <Counters a={last.snapshot.a} b={last.snapshot.b} />
      <p>{last.result ? 'The counts match, so the answer is true.' : 'The counts differ, so the answer is false.'}</p></>
  }
  return null
}
