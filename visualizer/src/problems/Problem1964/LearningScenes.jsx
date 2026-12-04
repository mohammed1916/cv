import { buildTrace } from './algorithm'
import { edgeExamples, sceneExample } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// Shows one authored example as heights above the answer it produces.
function ExampleRow({ obstacles }) {
  const { result } = buildTrace({ obstacles })
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={row} aria-label="Example heights">{obstacles.map((h, i) => <span key={i} style={chip}>{h}</span>)}</div>
    <output aria-label="Answer for this example">{`Answer: [${result.join(', ')}]`}</output>
  </div>
}

// Trace beat: the tails list after this obstacle, and the answer entry it writes.
function PlaceState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <small>obstacle {step.x} at index {step.i}, binary search position {step.pos}</small>
    <div style={row} aria-label="Tails list">
      {step.tails.map((h, k) => <span key={k} style={{ ...chip, outline: k === step.pos ? '2px solid var(--text)' : 'none' }}>{h}</span>)}
    </div>
    <div style={row} aria-label="Answers so far">{step.ans.map((a, k) => <span key={k} style={chip}>{a}</span>)}</div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step?.phase === 'place') return <PlaceState step={beat.step} />
  if (beat?.step?.phase === 'done') return <output aria-label="Result">{`Answer: [${beat.step.ans.join(', ')}]`}</output>
  if (sceneExample[scene.id]) return <ExampleRow obstacles={edgeExamples[sceneExample[scene.id]]} />
  if (scene.id === 'edge-empty') return <p role="note">Empty input is rejected by the input check.</p>
  if (scene.id === 'input-output' && run) return <div style={row} aria-label="Current heights">{run.input.obstacles.map((h, i) => <span key={i} style={chip}>{h}</span>)}</div>
  return null
}
