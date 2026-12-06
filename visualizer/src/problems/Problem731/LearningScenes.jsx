// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'

const PHASES = ['start', 'accept', 'reject', 'done']

// Map a scene to the trace phase it narrates. Unknown scene ids fall back to the whole trace.
function phaseOf(scene) {
  const id = String(scene?.id ?? '')
  if (PHASES.includes(id)) return id
  if (/empty|start|setup|prepare|init/.test(id)) return 'start'
  if (/reject|refuse|triple|clash|conflict/.test(id)) return 'reject'
  if (/accept|book|add|insert|overlap|double/.test(id)) return 'accept'
  if (/done|answer|result|return|final|complete/.test(id)) return 'done'
  return null
}

const span = ([a, b]) => `[${a}, ${b})`
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : word.endsWith('ch') ? 'es' : 's'}`

const NARRATION = {
  start: () => 'Two lists start empty: every accepted booking, and every stretch of time that two accepted bookings already share. The second list is the danger zone, because a third booking landing there would stack three deep.',
  accept: frame => {
    const added = frame.added ?? []
    const earlier = frame.booked.length - 1
    const before = frame.doubled.length - added.length
    const head = `Booking ${frame.op + 1} wants ${span(frame.attempt)}. ${before === 0 ? 'No time is shared by two bookings yet' : before === 1 ? 'The one shared stretch does not touch it' : `None of the ${plural(before, 'shared stretch')} touches it`}, so it cannot cause a triple stack and is accepted (true).`
    if (!added.length) return earlier === 0 ? `${head} It is the first booking, so there is nothing to overlap yet.` : `${head} It overlaps none of the ${plural(earlier, 'earlier booking')}, so the shared list stays the same.`
    return `${head} Clipping it against each earlier booking (later start, earlier end) leaves ${added.map(span).join(', ')}. ${added.length === 1 ? 'That stretch is' : 'Those stretches are'} now covered twice, so ${added.length === 1 ? 'it joins' : 'they join'} the shared list, which grows to ${frame.doubled.length}.`
  },
  reject: frame => {
    const [s, e] = frame.attempt
    const [ds, de] = frame.clash ?? [NaN, NaN]
    return `Booking ${frame.op + 1} wants ${span(frame.attempt)}. The shared stretch ${span([ds, de])} is already covered by two bookings, and the two half-open tests both pass: ${s} < ${de} and ${ds} < ${e}. Accepting would stack three bookings there, so the answer is false and neither list changes.`
  },
  done: frame => {
    const yes = frame.result.filter(Boolean).length
    return `Every request has an answer: ${yes} accepted and ${frame.result.length - yes} refused. The calendar ends with ${plural(frame.booked.length, 'booking')} and ${plural(frame.doubled.length, 'shared stretch')}, and no instant is covered three times.`
  },
}

// Beats for one scene. Each beat keeps the trace frame it draws, so the picture and the words agree.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const phase = phaseOf(scene)
  const frames = run.frames.filter(frame => (phase ? frame.phase === phase : true))
  return frames.map(frame => {
    const narrate = NARRATION[frame.phase] ?? (() => frame.message)
    return { title: scene?.title ?? frame.phase, narration: narrate(frame), frame }
  })
}

const same = (a, b) => a && b && a[0] === b[0] && a[1] === b[1]

export default function MyCalendarTwoScene({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.find(item => item.phase === phaseOf(scene)) ?? run?.frames?.at(-1)
  if (!run || !frame) return <p>This step does not run for the current input.</p>
  const rejected = frame.phase === 'reject'
  const added = frame.phase === 'accept' ? frame.added ?? [] : []
  const booked = frame.booked.map(([start, end], i) => ({
    start, end, group: 'Booked', label: span([start, end]),
    role: frame.phase === 'accept' && i === frame.booked.length - 1 ? 'current' : 'kept',
  }))
  const doubled = frame.doubled.map(([start, end]) => {
    const isNew = added.some(a => same(a, [start, end]))
    const isClash = rejected && same(frame.clash, [start, end])
    return { start, end, group: 'Shared by two bookings', label: isNew ? 'new' : isClash ? 'blocks request' : undefined, role: isNew || isClash ? 'active' : 'kept' }
  })
  const attempt = rejected ? [{ start: frame.attempt[0], end: frame.attempt[1], group: 'Request', role: 'rejected', label: `${span(frame.attempt)} refused` }] : []
  const { interval } = intervalView({ title: 'Bookings and the stretches two of them already share', intervals: [...booked, ...doubled, ...attempt], note: frame.message })
  const last = frame.result?.length ? frame.result.at(-1) : null
  return <div style={{ display: 'grid', gap: 8 }}>
    <p>{beat?.narration ?? NARRATION[frame.phase]?.(frame) ?? frame.message}</p>
    {interval ? <IntervalView {...interval} /> : <p>{frame.booked.length} bookings and {frame.doubled.length} shared stretches; too many to draw on one line.</p>}
    <output aria-label="Request outcome">
      {frame.attempt ? `Request ${span(frame.attempt)} returns ${last}` : frame.phase === 'done' ? `Answers: [${frame.result.join(', ')}]` : 'Calendar is empty'}
    </output>
  </div>
}
