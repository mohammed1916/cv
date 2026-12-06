// Scenes for the guided story. Every picture is drawn from frames of the same trace the walkthrough uses.
import IntervalView from '../../components/shared/IntervalView'

// Map a scene to the trace phase it narrates. Unknown scene ids fall back to the whole trace.
function phaseOf(scene) {
  const id = String(scene?.id ?? '')
  if (/sort|order|start|setup|prepare/.test(id)) return 'start'
  if (/check|consider|compare|test|inspect|skip|pass/.test(id)) return 'consider'
  if (/take|extend|join|chain|update|grow/.test(id)) return 'take'
  if (/done|answer|result|return|final/.test(id)) return 'done'
  return null
}

const NARRATION = {
  start: frame => `The pairs are copied and ordered by their right value, with the left value breaking ties. The first pair in this order finishes earliest, so it leaves the most room for the pairs after it. ${frame.sorted.length} pairs are ready, and the chain is empty.`,
  consider: frame => {
    const [left, right] = frame.pair
    const end = frame.current === -Infinity ? 'the start of the line' : `the chain end ${frame.current}`
    return frame.take
      ? `Pair [${left}, ${right}] begins at ${left}, which lies past ${end}. Nothing already in the chain overlaps it, so it can be added.`
      : `Pair [${left}, ${right}] begins at ${left}, which is not past ${end}. Touching is not enough, so it would overlap the chain and is skipped.`
  },
  take: frame => {
    const [left, right] = frame.pair
    return `Pair [${left}, ${right}] joins the chain, so the count rises to ${frame.count}. Its right value ${right} becomes the new chain end, and later pairs must begin after it.`
  },
  done: frame => `Every sorted pair has been checked, so the chain cannot grow further. The longest chain holds ${frame.result} pairs.`,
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

export default function PairChainScene({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const sorted = frame.sorted
  const intervals = sorted.map((pair, i) => {
    let role = 'pending'
    if (frame.kept.includes(i)) role = 'kept'
    else if (i < frame.index) role = 'rejected'
    if (i === frame.index && frame.phase !== 'done') role = frame.take ? 'merged' : 'current'
    return { start: pair[0], end: pair[1], group: 'pairs', label: `[${pair[0]}, ${pair[1]}]`, role }
  })
  const empty = frame.current === null || frame.current === -Infinity
  return <>
    <IntervalView title="Pairs sorted by right end" intervals={intervals}
      marker={empty ? null : frame.current} markerLabel="chain end"
      note={`Chain length ${frame.count}${empty ? '' : `, ends at ${frame.current}`}`} />
  </>
}
