// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
import { DPTable } from '../../components/shared/AlgorithmStatePrimitives'

// Each scene id picks the trace frames it shows. The ids match the phases in storyGuide.json.
const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  inspect: frame => frame.phase === 'cell' || frame.phase === 'merge',
  update: frame => frame.phase === 'store',
  done: frame => frame.phase === 'done',
}

// Narration written for this walkthrough. Each frame's own explanation from the trace is added after it.
const SCENE_TEXT = {
  start: 'The table starts empty. Each cell holds the fewest turns for one piece of the target, so the short pieces are filled first and the longer ones reuse them.',
  inspect: 'Take the first letter of a piece and compare it with later letters. Its own turn is the baseline. A later equal letter can share that turn, so the cost becomes the middle part plus the rest of the piece.',
  update: 'The cheapest choice for this piece is written into its cell. Longer pieces read this value later, so each cell is final once it is written.',
  done: 'Every piece has been filled. The top-right cell covers the whole target, so its value is the fewest turns for the full string.',
}

// One beat per trace frame in the scene. The narration joins the scene's text with the frame's explanation.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = SCENE_FILTERS[scene.id]
  const text = SCENE_TEXT[scene.id]
  if (!filter || !text) return []
  return run.frames.filter(filter).map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.why}`,
    frame,
  }))
}

// Cells that the frame highlights: the piece being printed, plus the two parts of a merge.
function relatedFor(frame) {
  const related = []
  if (frame.phase === 'cell') related.push({ row: frame.i + 1, column: frame.j })
  if (frame.phase === 'merge') related.push({ row: frame.i + 1, column: frame.k - 1 }, { row: frame.k, column: frame.j })
  if (frame.phase === 'store' && frame.k !== null) related.push({ row: frame.i + 1, column: frame.k - 1 }, { row: frame.k, column: frame.j })
  return related
}

function Beat({ item, labels }) {
  const { frame } = item
  const active = frame.i !== null && frame.j !== null ? { row: frame.i, column: frame.j } : null
  return <section style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{item.title}</strong></p>
    <p>{item.narration}</p>
    <DPTable title="Turns to print s[i..j]" values={frame.dp} rowLabels={labels} columnLabels={labels}
      activeCell={active} relatedCells={relatedFor(frame)} />
    {frame.compare && <output aria-label="Merge comparison">{`${frame.compare.left.label} ${frame.compare.left.value} ${frame.compare.op} ${frame.compare.right.label} ${frame.compare.right.value}. ${frame.compare.verdict}`}</output>}
    {frame.phase === 'done'
      ? <output aria-label="Current cell">{`Fewest turns: ${frame.result}`}</output>
      : active && <output aria-label="Current cell">{`Cell [${frame.i}, ${frame.j}] = ${frame.dp[frame.i][frame.j]}`}</output>}
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  const steps = getLearningSteps({ scene, run })
  const list = beat ? [beat] : steps
  if (!run) return <p>Run the input to see this scene.</p>
  if (!list.length) return <p>This scene does not run for the current input.</p>
  const labels = [...run.input]
  return <>{list.map((item, index) => <Beat key={index} item={item} labels={labels} />)}</>
}
