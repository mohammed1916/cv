// Scene pictures for the guided story. Each picture reads the same run the walkthrough uses.
// Implementation scenes read the frame for their step (beat.step), so counts and pointers match the code line.
import { EDGE_INPUTS } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'

export { getLearningSteps } from './learningSteps.js'

const TYPE = ['circular 0', 'square 1']
const LABEL = v => (v === 0 ? 'C' : 'S')

// Students in queue order. The front student is marked; `gone` counts students who already left (for display only).
function Queue({ label, students, marked, note }) {
  return <div className="guided-learning__pieces" aria-label={label}>
    <small>{label}</small>
    {students.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={marked === i ? 'current' : undefined}>
      {LABEL(value)}
    </span>)}
    {note ? <small>{note}</small> : null}
  </div>
}

// Sandwich stack, top first. `served` = sandwiches already taken (prefix), `current` = the one being checked.
function Stack({ sandwiches, served = -1, current = -1, blocked = false }) {
  return <div className="guided-learning__pieces" aria-label="Sandwich stack, top first">
    <small>Sandwich stack, top first</small>
    {sandwiches.map((value, i) => {
      const eaten = i <= served
      const tone = i === current ? (blocked ? 'blocked' : 'current') : eaten ? 'done' : undefined
      return <span key={i} className="guided-learning__piece" data-tone={tone} style={eaten ? { opacity: 0.45, textDecoration: 'line-through' } : undefined}>
        {LABEL(value)}
      </span>
    })}
    {blocked ? <small>Top sandwich has no taker left.</small> : null}
  </div>
}

// Remaining students per type. `counts` comes from the frame snapshot, so it reflects the trace at this step.
function Counts({ counts, waiting }) {
  return <table className="guided-table" aria-label="Students wanting each type">
    <thead><tr><th>Type</th><th>Students wanting it</th></tr></thead>
    <tbody>
      {TYPE.map((label, k) => <tr key={k}><th>{label}</th><td>{counts[k]}</td></tr>)}
      <tr><th>Still waiting</th><td>{waiting}</td></tr>
    </tbody>
  </table>
}

function initialCounts(students) {
  const counts = [0, 0]
  students.forEach(s => { counts[s]++ })
  return counts
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  const step = beat?.step ?? null

  if (id in EDGE_INPUTS) {
    const edge = buildTrace(parseInput(EDGE_INPUTS[id]))
    const last = edge.frames.at(-1)
    return <>
      <Queue label="Students in queue" students={edge.input.students} />
      <Stack sandwiches={edge.input.sandwiches} served={last.phase === 'serve' ? last.index : -1} />
      <Counts counts={last.snapshot.count} waiting={edge.result} />
      <p role="status">Students still waiting: {edge.result}</p>
    </>
  }

  if (id === 'impl-count') {
    const counts = step ? step.snapshot.count : initialCounts(run.input.students)
    return <>
      <Queue label="Students in queue" students={run.input.students} />
      <Counts counts={counts} waiting={run.input.students.length} />
      <p role="status">{step?.message ?? 'Count each student once.'}</p>
    </>
  }

  if (id === 'impl-serve') {
    if (!step) return <p role="status">This input never serves a sandwich.</p>
    const { snapshot } = step
    return <>
      <Stack sandwiches={run.input.sandwiches} served={step.index} current={step.index} />
      <Counts counts={snapshot.count} waiting={snapshot.left} />
      <p role="status">{step.message}</p>
    </>
  }

  if (id === 'impl-stuck') {
    if (!step) return <p role="status">This input never gets stuck: every sandwich is served.</p>
    const { snapshot } = step
    return <>
      <Stack sandwiches={run.input.sandwiches} served={step.index - 1} current={step.index} blocked />
      <Counts counts={snapshot.count} waiting={snapshot.left} />
      <p role="status">{step.message}</p>
    </>
  }

  if (id === 'impl-done' || id === 'input-output' || id === 'expected-count') {
    const final = run.frames.at(-1)
    const counts = final.snapshot.count
    return <>
      <Queue label="Students in queue" students={run.input.students} />
      <Stack sandwiches={run.input.sandwiches} served={final.phase === 'serve' ? final.index : -1} />
      <Counts counts={counts} waiting={run.result} />
      <p role="status">The answer for this input is {run.result}.</p>
    </>
  }

  if (id === 'req-two-types' || id === 'intuition-count' || id === 'chosen-counts') {
    return <Counts counts={initialCounts(run.input.students)} waiting={run.input.students.length} />
  }

  if (id === 'alt-rotate-queue' || id === 'alt-scan-for-taker' || id === 'alt-pair-by-position') {
    return <>
      <Queue label="Students in queue" students={run.input.students} />
      <Stack sandwiches={run.input.sandwiches} />
    </>
  }

  const last = run.frames.at(-1)
  return <>
    <Queue label="Students in queue" students={run.input.students} />
    <Stack sandwiches={run.input.sandwiches} served={last.phase === 'serve' ? last.index : -1} />
    <p role="status">{last?.message ?? 'No step to show.'}</p>
  </>
}
