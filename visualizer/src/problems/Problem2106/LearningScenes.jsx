// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace frames.
import { buildTrace } from './algorithm.js'
import { exampleFor, reachCost, PHASE_SCENES } from './learningSteps'
export { getLearningSteps } from './learningSteps'

const chip = (active, mark) => ({
  fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, color: 'var(--text)',
  border: active ? '2px solid var(--text)' : '1px solid var(--border)',
  background: mark === 'l' || mark === 'r' ? 'color-mix(in srgb, var(--primary) 28%, transparent)' : 'var(--surface2)',
})

// Fruit positions in order, with the start marked. marks: { index: 'l' | 'r' } for the window ends.
function FruitRow({ fruits, startPos, marks = {} }) {
  return <ol aria-label="Fruit positions" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', listStyle: 'none', padding: 0 }}>
    {fruits.map(([position, amount], index) => <li key={position} style={chip(marks[index] !== undefined, marks[index])} data-position={position}>
      {position}: {amount} {marks[index] === 'l' ? '(left end)' : marks[index] === 'r' ? '(right end)' : ''}
    </li>)}
    <li style={chip(true)} data-start={startPos}>start {startPos}</li>
  </ol>
}

function ExampleScene({ example, narration }) {
  const { fruits, startPos, k } = example
  const { result } = buildTrace(example)
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <FruitRow fruits={fruits} startPos={startPos} />
    <small>Budget: {k} steps</small>
    <output aria-label="Answer for this example">Most fruit: {result}</output>
  </div>
}

// The trace state for one implementation operation.
function StepState({ step, narration, fruits, startPos }) {
  if (!step) return <p>{narration}</p>
  const marks = {}
  if (step.i >= 0 && step.i < fruits.length) marks[step.i] = 'l'
  if (step.j >= 0 && step.j < fruits.length) marks[step.j] = 'r'
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <FruitRow fruits={fruits} startPos={startPos} marks={marks} />
    <output aria-label="Best so far">Best so far: {step.best}{step.cost !== null && step.cost !== undefined ? ` · cost of this stretch: ${step.cost}` : ''}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const narration = beat?.narration ?? ''
  const example = exampleFor(id)
  if (example) return <ExampleScene example={example} narration={narration} />
  if (id === 'input-output' && run?.input) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <FruitRow fruits={run.input.fruits} startPos={run.input.startPos} />
    <small>Budget: {run.input.k} steps</small>
  </div>
  if (id === 'expected-answer' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p>{narration}</p>
    <output aria-label="Expected answer">Most fruit: {run.result}</output>
  </div>
  if (id === 'fruit-rule' && run?.input) {
    const { fruits, startPos } = run.input
    const last = fruits.length - 1
    return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
      <p>{narration}</p>
      <FruitRow fruits={fruits} startPos={startPos} marks={{ 0: 'l', [last]: 'r' }} />
      <output aria-label="Cost of the first and last positions">Cost to reach both ends: {reachCost(startPos, fruits, 0, last)}</output>
    </div>
  }
  if (PHASE_SCENES[id]) return <StepState step={beat?.step} narration={narration} fruits={run?.input?.fruits ?? []} startPos={run?.input?.startPos} />
  return <p>{narration}</p>
}
