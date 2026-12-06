// Guided-story scenes for Problem 715. Every picture and sentence is drawn from frames of the same trace the walkthrough uses.
import IntervalView from '../../components/shared/IntervalView'
import { intervalView } from '../../components/shared/intervalModel.js'
import SegtreeView from '../../components/shared/SegtreeView'
import OperationLog from '../../components/shared/OperationLog'

// Map a scene id to the trace phases it narrates. Unknown ids fall back to the whole trace.
function phasesOf(scene) {
  const id = String(scene?.id ?? '')
  if (/start|setup|empty|init|prepare/.test(id)) return ['start']
  if (/add|merge|absorb|insert/.test(id)) return ['addRange']
  if (/remove|split|cut|delete/.test(id)) return ['removeRange']
  if (/query|check|cover|ask/.test(id)) return ['queryRange']
  if (/done|answer|result|return|final/.test(id)) return ['done']
  return null
}

const fmt = list => (list.length ? list.map(([a, b]) => `[${a}, ${b})`).join(', ') : 'nothing')
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

function narrate(frame, before, run) {
  const op = frame.op === null || frame.op === undefined ? null : run.input[frame.op]
  if (frame.phase === 'start') {
    return `The module begins with an empty list of disjoint half-open ranges. ${plural(run.input.length, 'operation')} will be applied one at a time, and any query asked now would answer false.`
  }
  if (frame.phase === 'done') {
    const answers = frame.log.filter(entry => entry.name === 'queryRange').map(entry => String(entry.returned))
    return `Every operation has been applied, so the work stops. The final list holds ${fmt(frame.intervals)}, and the query answers in order are ${answers.length ? answers.join(', ') : 'none (no queries were asked)'}.`
  }
  const [name, l, r] = op
  const prev = before?.intervals ?? []
  if (name === 'addRange') {
    const touched = prev.filter(([a, b]) => !(b < l || a > r))
    const merged = frame.intervals.find(([a, b]) => a <= l && r <= b)
    return touched.length
      ? `Adding [${l}, ${r}): it overlaps or touches ${fmt(touched)}, so those pieces are absorbed into one block ${fmt([merged])}. The list had ${plural(prev.length, 'range')} and now holds ${frame.intervals.length}.`
      : `Adding [${l}, ${r}): no tracked range overlaps or touches it, so it is inserted on its own in sorted position. The list now holds ${plural(frame.intervals.length, 'range')}.`
  }
  if (name === 'removeRange') {
    const hit = prev.filter(([a, b]) => !(b <= l || a >= r))
    return hit.length
      ? `Removing [${l}, ${r}): it cuts into ${fmt(hit)}. Only the parts outside the cut survive, leaving ${fmt(frame.intervals)}.`
      : `Removing [${l}, ${r}): no tracked range reaches inside it, so the list is unchanged at ${fmt(frame.intervals)}.`
  }
  const holder = frame.intervals.find(([a, b]) => a <= l && l < b)
  if (frame.returned) return `Querying [${l}, ${r}): the single range ${fmt([holder])} starts at or before ${l} and ends at or after ${r}, so the answer is true.`
  return holder
    ? `Querying [${l}, ${r}): the range ${fmt([holder])} holds ${l} but stops at ${holder[1]}, before ${r}. A gap follows, so the answer is false.`
    : `Querying [${l}, ${r}): no tracked range contains the point ${l}, so the start is already uncovered and the answer is false.`
}

// Beats for one scene. Each beat keeps the trace frame it draws, so the picture and the words agree.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames?.length) return []
  const phases = phasesOf(scene)
  const out = []
  run.frames.forEach((frame, i) => {
    if (phases && !phases.includes(frame.phase)) return
    out.push({ title: scene.title, narration: narrate(frame, run.frames[i - 1], run), frame })
  })
  return out
}

export default function RangeModuleScene({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!run || !frame) return <p>Enter valid operations to see this scene.</p>
  const op = frame.op === null || frame.op === undefined || frame.phase === 'done' ? null : run.input[frame.op]
  const role = !op ? null : op[0] === 'addRange' ? 'current' : op[0] === 'removeRange' ? 'rejected' : frame.returned ? 'merged' : 'rejected'
  const intervals = [
    ...frame.intervals.map(([start, end]) => ({ start, end, group: 'Tracked ranges', role: 'kept' })),
    ...(op ? [{ start: op[1], end: op[2], group: `Operation: ${op[0]}`, role, label: op[0] === 'queryRange' ? (frame.returned ? 'fully covered' : 'not fully covered') : undefined }] : []),
  ]
  const { interval } = intervalView({ title: 'Tracked ranges after this operation (half-open)', intervals, note: frame.message })
  return <div className="guided-learning__scene-body" aria-label={`Scene: ${scene?.title ?? 'Range Module'}`}>
    {interval && <IntervalView {...interval} />}
    {frame.seg && <SegtreeView {...frame.seg} />}
    <OperationLog title="Operations" ops={frame.log ?? []} current={frame.op ?? -1} />
    {beat?.narration && <p>{beat.narration}</p>}
  </div>
}
