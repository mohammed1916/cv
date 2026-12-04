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
  if (beat?.step) return <>
    <p role="status">{beat.step.message}</p>
    <Letters label="Destination slots" items={beat.step.snapshot.slots} />
  </>
  if (EDGE_EXAMPLES[scene.id]) {
    const example = JSON.parse(EDGE_EXAMPLES[scene.id])
    return <>
      <Letters label="Example letters" items={example.s.split('')} />
      <Letters label="Example indices" items={example.indices} />
    </>
  }
  return <Letters label="Current answer" items={run.result.split('')} />
}
