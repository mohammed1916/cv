// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'
import IndexedSequence from '../../components/shared/IndexedSequence'

// Map a scene to the trace phases it narrates. Unknown scene ids fall back to the whole trace.
function phasesOf(scene) {
  const id = String(scene?.id ?? '')
  if (/done|answer|result|return|final/.test(id)) return ['done']
  if (/sort|order|start|setup|prepare/.test(id)) return ['start']
  if (/check|consider|compare|inspect|test/.test(id)) return ['compare']
  if (/two|add2|empty|none/.test(id)) return ['add2']
  if (/one|add1|single|top/.test(id)) return ['add1']
  if (/skip|satisf|pass|keep/.test(id)) return ['skip']
  if (/add|choose|pick|update/.test(id)) return ['add2', 'add1']
  return null
}

const show = v => (v === null || v < 0 ? 'none yet' : String(v))

const NARRATION = {
  start: (frame, run) => `The ${run.sorted.length} intervals are reordered by right end, and when two share a right end the one starting later comes first. A point placed near a right end can then serve as many later intervals as possible. No points are chosen yet.`,
  compare: (frame, run) => {
    const [s, e] = run.sorted[frame.index]
    if (frame.b === null || frame.b < 0) return `Interval [${s}, ${e}] comes next. Nothing is chosen yet, so it certainly holds no chosen point.`
    return `Interval [${s}, ${e}] comes next. Only the two largest chosen points, ${show(frame.a)} and ${show(frame.b)}, can reach it, so its start ${s} is measured against them.`
  },
  add2: (frame, run) => {
    const [s, e] = run.sorted[frame.index]
    const reason = frame.chosen.length === 2 ? 'No point has been chosen yet' : `Start ${s} sits beyond every chosen point`
    return `${reason}, so this interval holds none. Points ${e - 1} and ${e}, its two rightmost, are added, and the set grows to ${frame.chosen.length}.`
  },
  add1: (frame, run) => {
    const [s, e] = run.sorted[frame.index]
    const p = frame.chosen[frame.chosen.length - 1]
    return `Start ${s} passes the older point but not the newer one, so exactly one chosen point lies in [${s}, ${e}]. One more point, ${p}, is added as far right as it can go, and the set grows to ${frame.chosen.length}.`
  },
  skip: (frame, run) => {
    const [s, e] = run.sorted[frame.index]
    return `Both ${frame.a} and ${frame.b} lie inside [${s}, ${e}] because start ${s} is not above either. The interval already has two points, so nothing changes.`
  },
  done: (frame, run) => `All ${run.sorted.length} intervals have been handled, and each holds at least two chosen points. The smallest such set has ${frame.chosen.length} points.`,
}

// Beats for one scene. Each beat keeps the trace frame it draws, so the picture and the words agree.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run?.frames?.length) return []
  const phases = phasesOf(scene)
  const frames = run.frames.filter(frame => (phases ? phases.includes(frame.phase) : true))
  if (!frames.length) return []
  return frames.map(frame => {
    const narrate = NARRATION[frame.phase]
    return { title: scene.title, narration: narrate ? narrate(frame, run) : frame.message, frame }
  })
}

export default function SetIntersectionScene({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const current = frame.index >= 0 && frame.phase !== 'done' ? run.sorted[frame.index] : null
  const { interval } = intervalView({
    title: 'Intervals sorted by right end, with the chosen points', closed: true,
    note: `Chosen ${frame.chosen.length}; last two points ${show(frame.a)} and ${show(frame.b)}`,
    marker: current ? current[1] : null, markerLabel: 'current end',
    intervals: [
      ...run.sorted.map(([start, end], i) => ({
        start, end, group: 'Sorted intervals',
        role: i === frame.index && frame.phase !== 'done' ? (frame.phase === 'skip' ? 'kept' : 'current') : i < frame.index || frame.phase === 'done' ? 'done' : 'pending',
      })),
      ...frame.chosen.map(p => ({ start: p, end: p, label: String(p), group: 'Chosen points', role: 'merged' })),
    ],
  })
  return <>
    {interval ? <IntervalView {...interval} /> : null}
    <IndexedSequence label="Chosen points" length={frame.chosen.length} valueAt={i => frame.chosen[i]} active={frame.chosen.length - 1} />
  </>
}
