import { getLearningSteps, edgeExampleInputs } from './learningSteps'

export { getLearningSteps }

// Each scene shows its narration, the input it talks about, and the count table for implementation beats.
export default function LearningScenes({ scene, run, beat }) {
  const step = beat?.step
  const counts = step?.snapshot?.counts
  const out = step?.snapshot?.out
  return <div style={{ display: 'grid', gap: 10 }}>
    {beat?.narration && <p>{beat.narration}</p>}
    {edgeExampleInputs[scene.id] && <p><code>Example input: {edgeExampleInputs[scene.id]}</code></p>}
    {!edgeExampleInputs[scene.id] && run && <p><code>Input: [{run.input.join(',')}]</code></p>}
    {counts && <table aria-label="Counts so far">
      <thead><tr><th>Value</th><th>Count</th></tr></thead>
      <tbody>{Object.entries(counts).map(([v, c]) => <tr key={v}><th>{v}</th><td>{c}</td></tr>)}</tbody>
    </table>}
    {out && <p><code>Output so far: [{out.join(',')}]</code></p>}
  </div>
}
