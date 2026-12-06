// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'

// Map a scene to the trace phase it narrates. Unknown scene ids fall back to the whole trace.
function phaseOf(scene) {
  const id = String(scene?.id ?? '')
  if (/empty|start|setup|prepare|init/.test(id)) return 'start'
  if (/reject|refuse|clash|conflict|overlap/.test(id)) return 'reject'
  if (/accept|book|free|add|insert|take/.test(id)) return 'accept'
  if (/done|answer|result|return|final/.test(id)) return 'done'
  return null
}

const span = ([a, b]) => `[${a}, ${b})`

const NARRATION = {
  start: () => 'The calendar holds no bookings yet. Each request will be tested against everything already stored, and stored only when it shares no time with any of them.',
  accept: frame => {
    const others = frame.booked.length - 1
    return others === 0
      ? `Request ${frame.op + 1} asks for ${span(frame.attempt)}. Nothing is stored yet, so it cannot collide with anything and goes straight into the calendar. The answer for this request is true.`
      : `Request ${frame.op + 1} asks for ${span(frame.attempt)}. Each of the ${others} stored booking${others === 1 ? '' : 's'} either ends at or before ${frame.attempt[0]} or starts at or after ${frame.attempt[1]}, so none shares any time with it. It is stored, and the answer is true.`
  },
  reject: frame => {
    const [s, e] = frame.attempt
    const [bs, be] = frame.clash
    return `Request ${frame.op + 1} asks for ${span(frame.attempt)}. The stored ${span(frame.clash)} passes both tests: ${s} comes before its end ${be}, and its start ${bs} comes before ${e}. The two share time, so the calendar is left unchanged and the answer is false.`
  },
  done: frame => {
    const yes = frame.result.filter(Boolean).length
    return `All ${frame.result.length} requests have been answered: ${yes} stored and ${frame.result.length - yes} refused. The calendar ends with ${frame.booked.length} non-overlapping booking${frame.booked.length === 1 ? '' : 's'}.`
  },
}

// Beats for one scene. Each beat keeps the trace frame it draws, so the picture and the words agree.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run?.frames?.length) return []
  const phase = phaseOf(scene)
  const frames = run.frames.filter(frame => (phase ? frame.phase === phase : true))
  if (!frames.length) return []
  return frames.map(frame => {
    const narrate = NARRATION[frame.phase] ?? (() => frame.message)
    return { title: scene.title, narration: narrate(frame), frame }
  })
}

export default function CalendarScene({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const rejected = frame.phase === 'reject'
  const booked = frame.booked.map(([start, end], i) => {
    let role = 'kept'
    if (frame.phase === 'accept' && i === frame.booked.length - 1) role = 'current'
    else if (rejected && frame.clash[0] === start && frame.clash[1] === end) role = 'active'
    return { start, end, group: 'Calendar', label: span([start, end]), role }
  })
  const attempt = rejected ? [{ start: frame.attempt[0], end: frame.attempt[1], group: 'Request', role: 'rejected', label: `${span(frame.attempt)} refused` }] : []
  const { interval } = intervalView({ title: 'Stored bookings (half-open, touching ends allowed)', intervals: [...booked, ...attempt], note: frame.message })
  const last = frame.result?.length ? frame.result.at(-1) : null
  return <>
    {interval ? <IntervalView {...interval} /> : <p>{frame.booked.length} bookings stored; too many to draw on one line.</p>}
    <output aria-label="Request outcome">
      {frame.attempt ? `Request ${span(frame.attempt)} returns ${last}` : frame.phase === 'done' ? `Answers: [${frame.result.join(', ')}]` : 'Calendar is empty'}
    </output>
  </>
}
