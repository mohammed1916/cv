// Scenes for the guided story. Pictures come from the same run the walkthrough uses, or from the authored edge examples.
import { edgeExamples, edgeCases } from './learningSteps'
import { buildTrace } from './algorithm'
export { getLearningSteps } from './learningSteps'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function TaskRow({ tasks, sessionTime }) {
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {tasks.map((t, i) => <span key={i} style={chip}>task {i}: {t} h</span>)}
    </div>
    <small>session length {sessionTime} h</small>
  </div>
}

// Edge scenes show their authored example and the answer the trace produces for it.
function EdgeScene({ id }) {
  const edge = edgeCases[id]
  if (!edge.example) return <p role="note">{edge.text}</p>
  const base = edgeExamples[edge.example]
  const tasks = edge.reversed ? [...base.tasks].reverse() : base.tasks
  const { result } = buildTrace({ tasks, sessionTime: base.sessionTime })
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <TaskRow tasks={tasks} sessionTime={base.sessionTime} />
    <output aria-label="Answer for this example">{`Fewest sessions: ${result}`}</output>
  </div>
}

// Trace beat: the state after this operation.
function StepState({ step }) {
  const { inSet = [], value, full } = step.snapshot ?? {}
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    {inSet.length > 0 && <div aria-label="Tasks in this subset" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {inSet.map((t, i) => <span key={i} style={chip}>{t} h</span>)}
    </div>}
    {value && <small>{value[0]} session(s), {value[1]} h in the last one</small>}
    {full !== undefined && <small>subsets processed: {step.snapshot.mask ?? 0} of {full}</small>}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: task durations and one session length, given as JSON. Output: the fewest sessions.</p>
    <TaskRow tasks={run.input.tasks} sessionTime={run.input.sessionTime} />
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run.result}</output>
  </>
  if (edgeCases[id]) return <EdgeScene id={id} />
  if (beat?.step) return <StepState step={beat.step} />
  if (id === 'chosen-strategy') return <p>The chosen method stores one best entry per subset of tasks.</p>
  return null
}
