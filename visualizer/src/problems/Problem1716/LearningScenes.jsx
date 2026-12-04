// Scene pictures for the guided story. Fixed examples are drawn with the same deposit rule the trace uses.
import { depositOn, getLearningSteps as narrate } from './learningSteps.js'

export { getLearningSteps } from './learningSteps.js'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

function DaysStrip({ from, to, highlight }) {
  const days = []
  for (let d = from; d <= to; d++) days.push(d)
  return <div className="guided-learning__pieces">
    {days.map(day => <span key={day} className="guided-learning__piece" data-tone={day === highlight ? 'hot' : undefined}>
      <small>{DAYS[day % 7]} {day + 1}</small> {depositOn(day)}
    </span>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  const beats = narrate({ scene, run })
  let picture = null

  if (id === 'edge-first-day') picture = <DaysStrip from={0} to={0} highlight={0} />
  else if (id === 'edge-end-of-first-week') picture = <DaysStrip from={0} to={6} />
  else if (id === 'edge-first-higher-monday') picture = <DaysStrip from={6} to={7} highlight={7} />
  else if (id === 'req-partial-week') picture = <DaysStrip from={7} to={12} />
  else if (id === 'req-monday-reset') picture = <DaysStrip from={6} to={7} highlight={7} />
  else if (id === 'req-week-block') picture = <DaysStrip from={0} to={13} />
  else if (id === 'intuition-daily-step') picture = <DaysStrip from={0} to={6} />
  else if (id === 'intuition-monday-reset') picture = <DaysStrip from={5} to={8} highlight={7} />
  else if (id === 'req-total-not-last') picture = <DaysStrip from={6} to={7} highlight={7} />

  return <>
    {/* Implementation scenes have one beat per trace frame; show the first here and let the walkthrough step through the rest. */}
    {(id.startsWith('impl-') ? beats.slice(0, 1) : beats).map((beat, i) => <p key={i}>{beat.narration}</p>)}
    {picture}
  </>
}
