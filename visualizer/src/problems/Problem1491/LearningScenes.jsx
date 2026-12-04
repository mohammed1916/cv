// Scenes for the guided story. Pictures come from the same data the walkthrough and the tests use.
import { EDGE_CASES, OPERATION_PHASE, getLearningSteps, removedIndices, edgeTrace } from './learningSteps.js'

export { getLearningSteps }

function Bars({ salary, index = null, removed = [], label }) {
  const top = Math.max(...salary)
  return <div role="img" aria-label={label} style={{ display: 'flex', alignItems: 'flex-end', gap: 8, height: 140 }}>
    {salary.map((value, i) => <div key={i} data-index={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1 }}>
      <div style={{
        width: '100%', height: `${(value / top) * 110}px`, boxSizing: 'border-box',
        background: removed.includes(i) ? '#fca5a5' : '#7dd3fc',
        border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
      }} />
      <small style={{ fontFamily: 'monospace' }}>{value}</small>
    </div>)}
  </div>
}

function EdgeScene({ scene }) {
  const { salary, answer } = EDGE_CASES[scene.id]
  const trace = edgeTrace(scene.id)
  return <>
    <Bars salary={salary} removed={removedIndices(salary)} label={`${scene.title} example`} />
    <p>Red bars are removed. Remaining average: <output aria-label="Answer">{trace.result}</output>{trace.result === answer ? '' : ' (check the example)'}</p>
  </>
}

function OperationScene({ scene, beat, run }) {
  const step = beat?.step
  if (!step || !run) return <p role="status">Enter valid input to see this operation.</p>
  const phase = OPERATION_PHASE[scene.id]
  return <>
    <Bars salary={run.input.salary} index={step.snapshot?.index ?? null} removed={phase === 'done' ? removedIndices(run.input.salary) : []} label={`${scene.title} state`} />
    <p role="status">{step.message}</p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  if (EDGE_CASES[scene.id]) return <EdgeScene scene={scene} />
  if (OPERATION_PHASE[scene.id]) return <OperationScene scene={scene} beat={beat} run={run} />
  return <p>{beat?.narration}</p>
}
