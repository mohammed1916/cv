import { getLearningSteps, edgeRun, EDGE_BY_ID } from './learningSteps.js'

export { getLearningSteps }

const Flower = ({ day, tone }) => <span className="guided-learning__piece" data-tone={tone} style={{ fontFamily: 'monospace' }}>{day}</span>

// A fixed edge case: its garden, the parameters, and the answer the scene states.
function EdgeView({ edge }) {
  const result = edgeRun(edge).result
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{edge.input.bloomDay.length} flowers, m = {edge.input.m}, k = {edge.input.k}</p>
    <div className="guided-learning__pieces" aria-label="Bloom days of the edge case">
      {edge.input.bloomDay.map((day, i) => <Flower key={i} day={day} tone="garden" />)}
    </div>
    <output aria-label="Solver answer">Answer: {result}</output>
  </div>
}

// One search state from the trace: the range, the probed day and which flowers have bloomed by it.
function SearchView({ run, step }) {
  const s = step.snapshot
  const days = run.input.bloomDay
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>Range [{s.lo ?? '-'}, {s.hi ?? '-'}]{s.mid !== null && s.mid !== undefined ? `, probing day ${s.mid}` : ''}</p>
    <div className="guided-learning__pieces" aria-label="Flowers bloomed by the probed day">
      {days.map((day, i) => <Flower key={i} day={day} tone={s.mid !== null && s.mid !== undefined && day <= s.mid ? 'ready' : 'waiting'} />)}
    </div>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const edge = EDGE_BY_ID.get(scene.id)
  if (edge) return <EdgeView edge={edge} />
  if (beat?.step && run) return <SearchView run={run} step={beat.step} />
  if (scene.id === 'problem-input' && run) return <div className="guided-learning__pieces">{run.input.bloomDay.map((day, i) => <Flower key={i} day={day} tone="garden" />)}</div>
  if (scene.id === 'selection-choice') return <p>Binary search on the day, with a linear greedy check.</p>
  return null
}
