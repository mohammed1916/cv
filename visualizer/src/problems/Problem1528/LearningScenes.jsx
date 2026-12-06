import { getLearningSteps, EDGE_EXAMPLES } from './learningSteps.js'

export { getLearningSteps }

const Letters = ({ label, items }) => <div aria-label={label} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
  {items.map((item, k) => <span key={k} style={{ fontFamily: 'monospace', border: '1px solid var(--border)', padding: '3px 8px', borderRadius: 6 }}>{item ?? '·'}</span>)}
</div>

// Scene body: the input and output for problem scenes, the current slot state for implementation beats,
// and the authored example for edge scenes. Narration text comes from getLearningSteps.
export default function LearningScenes({ scene, run, beat }) {
  if (!run) return null
  const { s, indices } = run.input
  if (scene.id === 'input-output') return <>
    <Letters label="Letters of s" items={s.split('')} />
    <Letters label="Destination indices" items={indices} />
    <p>Output: <code>{run.result}</code></p>
  </>
  if (beat?.step) {
    const { i, slots } = beat.step.snapshot
    const cell = (highlight, extra) => ({
      width: 40, textAlign: 'center', fontFamily: 'monospace', padding: 4, boxSizing: 'border-box', borderRadius: 6,
      border: `${highlight ? 2 : 1}px solid ${highlight ? 'var(--text)' : 'var(--border)'}`,
      background: highlight ? 'var(--surface2)' : 'transparent', color: 'var(--text)', ...extra,
    })
    const target = i === null || i === undefined ? null : indices[i]
    return <>
      <p role="status">{beat.step.message}</p>
      <div aria-label="Letters in original order" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {s.split('').map((ch, k) => <div key={k} style={cell(k === i)}>
          <div>{ch}</div><small>from {k}</small><br /><small>to {indices[k]}</small>
        </div>)}
      </div>
      <p>Destination slots:</p>
      <div aria-label="Destination slots" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {slots.map((ch, k) => <div key={k} style={cell(k === target, { background: ch ? 'var(--surface2)' : 'transparent' })}>
          <div>{ch ?? '·'}</div><small>{k}</small>
        </div>)}
      </div>
    </>
  }
  if (EDGE_EXAMPLES[scene.id]) {
    const example = JSON.parse(EDGE_EXAMPLES[scene.id])
    return <>
      <Letters label="Example letters" items={example.s.split('')} />
      <Letters label="Example indices" items={example.indices} />
    </>
  }
  return <Letters label="Current answer" items={run.result.split('')} />
}
