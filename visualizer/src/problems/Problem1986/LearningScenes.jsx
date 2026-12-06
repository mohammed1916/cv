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

// Subset table: one cell per subset of tasks (bit i set = task i included).
// Filled cells show the stored pair (sessions, hours in last session); the current subset is highlighted.
function SubsetTable({ tasks, table = [], current }) {
  const cells = []
  for (let mask = 0; mask < (1 << tasks.length); mask++) cells.push(mask)
  return <div aria-label="Subset table" style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(8, cells.length)}, minmax(44px, 1fr))`, gap: 3, width: '100%' }}>
    {cells.map(mask => {
      const entry = table[mask]
      const hot = mask === current
      const label = tasks.map((t, i) => (mask & (1 << i) ? t : null)).filter(v => v !== null).join('+') || 'none'
      return <div key={mask} title={`subset ${label}`} style={{
        padding: '3px 2px', textAlign: 'center', fontFamily: 'monospace', fontSize: 11, borderRadius: 6,
        border: '1px solid var(--border)', fontWeight: hot ? 700 : 400,
        background: hot ? 'var(--primary)' : entry ? 'var(--surface2)' : 'var(--surface)',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
      }}>
        <div>{label}</div>
        <div>{entry ? `${entry[0]} / ${entry[1]}h` : '-'}</div>
      </div>
    })}
  </div>
}

// Trace beat: the state after this operation.
function StepState({ step, tasks }) {
  const { inSet = [], value, full, mask, table } = step.snapshot ?? {}
  const shown = tasks ?? step.snapshot?.tasks ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center', width: '100%' }}>
    <p><strong>{step.message}</strong></p>
    <div aria-label="Tasks" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {shown.map((t, i) => {
        const inside = mask !== null && mask !== undefined && (mask & (1 << i)) !== 0
        return <span key={i} style={{ ...chip, fontWeight: inside ? 700 : 400, background: inside ? 'var(--primary)' : chip.background, color: inside ? 'var(--on-primary, #fff)' : chip.color }}>task {i}: {t} h</span>
      })}
    </div>
    {inSet.length > 0 && <small aria-label="Tasks in this subset">Subset: {inSet.join(' + ')} h</small>}
    {table && shown.length > 0 && <SubsetTable tasks={shown} table={table} current={mask} />}
    {value && <small>{value[0]} session(s), {value[1]} h in the last one</small>}
    {full !== undefined && <small>subsets processed: {table ? table.length : 0} of {full + 1}</small>}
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
  if (beat?.step) return <StepState step={beat.step} tasks={run?.input?.tasks} />
  if (id === 'chosen-strategy') return <p>The chosen method stores one best entry per subset of tasks.</p>
  return null
}
