// Scenes for the guided story. Edge-case scenes draw their authored example; implementation scenes draw the trace beat.
import RootedTreeDiagram from '../../components/shared/RootedTreeDiagram'
import { edgeExamples, edgeScenes, edgeRun, getLearningSteps } from './learningSteps'
export { getLearningSteps }

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Subtree totals as chips, from the final frame of a run.
function SumChips({ sums }) {
  return <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Subtree sums">
    {Object.entries(sums).map(([id, total]) => <span key={id} style={chip}>node {id} → {total}</span>)}
  </div>
}

// Tree of an authored example with its answer, used by the requirement edge scenes.
function ExampleTree({ example }) {
  const run = edgeRun(example)
  const last = run.frames[run.frames.length - 1]
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <RootedTreeDiagram root={last.tree} roles={{}} title={`Example ${edgeExamples[example]}`} />
    <SumChips sums={last.sums} />
    <output aria-label="Answer for this example">{`Count: ${run.result}`}</output>
  </div>
}

// The comparison from the code line, written with the numbers of the current frame.
function Comparison({ step }) {
  if (step.focus === null || step.focus === undefined || step.leftTotal === undefined) return null
  const sum = step.leftTotal + step.rightTotal
  return <p aria-label="Comparison for the focus node" style={chip}>
    {`node ${step.focus}: value ${step.value} ${step.value === sum ? '=' : '≠'} left ${step.leftTotal} + right ${step.rightTotal} (${sum})`}
  </p>
}

// Trace beat for the implementation scenes: the node being visited and the matches so far.
function StepState({ step }) {
  const roles = {}
  step.matches.forEach(id => { roles[id] = 'target' })
  if (step.focus !== null && step.focus !== undefined) roles[step.focus] = 'focus'
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <Comparison step={step} />
    <RootedTreeDiagram root={step.tree} roles={roles} title="Tree (node ids inside the circles)" />
    <SumChips sums={step.sums} />
    <output aria-label="Matches">{`Matching nodes so far: ${step.count}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') {
    const last = run.frames[run.frames.length - 1]
    return <>
      <p>Input: a level-order array with null for a missing child. Output: how many nodes equal the sum of their descendants.</p>
      <RootedTreeDiagram root={last.tree} roles={{}} title="Current input" />
    </>
  }
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{String(run.result)}</output>
  </>
  if (id === 'descendant-rule') return <>
    <p>A node’s descendant sum is the total of every value below it. The node’s own value is not included.</p>
    <ExampleTree example="mixed" />
  </>
  if (edgeScenes[id]) {
    const edge = edgeScenes[id]
    return <>
      <p>{edge.text}</p>
      {edge.example ? <ExampleTree example={edge.example} /> : null}
    </>
  }
  if (beat?.step) return <StepState step={beat.step} />
  return null
}
