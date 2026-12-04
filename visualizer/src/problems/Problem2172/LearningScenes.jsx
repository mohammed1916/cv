// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show trace state.
import { exampleFor, getLearningSteps } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function ExampleRow({ example }) {
  const { nums, slots } = example.input
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Example numbers">
      {nums.map((value, index) => <span key={index} style={chip}>{value}</span>)}
      <span style={chip}>{slots} slot{slots === 1 ? '' : 's'}</span>
    </div>
    <output aria-label="Answer for this example">{`Best total: ${example.result}`}</output>
  </div>
}

// Trace beat: the mask in bits, its value and the best total so far.
function StepState({ step }) {
  const bits = step.mask >= 0 ? step.mask.toString(2).padStart(step.units, '0') : 'none yet'
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <small>mask {bits}</small>
    {step.best !== undefined && <output aria-label="Best total so far">{`Best so far: ${step.best}`}</output>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const current = beat ?? getLearningSteps({ scene, run })[0]
  if (current?.step) return <StepState step={current.step} />
  const example = exampleFor(scene.id)
  return <>
    <p>{current?.narration}</p>
    {example && <ExampleRow example={example} />}
  </>
}
