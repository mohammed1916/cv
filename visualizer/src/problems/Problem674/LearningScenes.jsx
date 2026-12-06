// Scenes for the guided story. Every picture is drawn from the trace frames of the run the walkthrough uses.
import IndexedSequence from '../../components/shared/IndexedSequence'

// Each scene id picks the trace frames it shows. The ids match the phases in storyGuide.json.
const SCENE_FILTERS = {
  start: frame => frame.phase === 'start',
  inspect: frame => frame.phase === 'grow' || frame.phase === 'reset',
  update: frame => frame.phase === 'best',
  done: frame => frame.phase === 'done',
}

// Narration written for this walkthrough. Each frame's own explanation from the trace is added after it.
const SCENE_TEXT = {
  start: 'The window [l, r] begins on the first value. One value on its own already counts as a rising run, so the best length starts at 1.',
  inspect: 'Move r one step right and compare the new value with the one just before it. A strictly larger value lets the window keep its start; a flat or falling step means no rising run can cross it, so l jumps to r.',
  update: 'After each step the window holds a rising run that ends at r. Its length is r - l + 1, and the best length keeps whichever is larger.',
  done: 'Every value has been the right edge once. The best length recorded along the way is the longest rising run in the whole array.',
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

function roleAt(frame, i) {
  if (i === frame.l && i === frame.r) return 'l = r'
  if (i === frame.l) return 'l'
  if (i === frame.r) return 'r'
  if (i > frame.l && i < frame.r) return 'in run'
  if (frame.compare && frame.phase !== 'best' && i === frame.r - 1) return 'r - 1'
  return ''
}

function Beat({ item, run }) {
  const { frame } = item
  return <section style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{item.title}</strong></p>
    <p>{item.narration}</p>
    <IndexedSequence label="Values with window [l, r]" length={run.input.length} active={frame.r}
      valueAt={i => run.input[i]} roleAt={i => roleAt(frame, i)} />
    {frame.compare && <output aria-label="Comparison">{`${frame.compare.left.label} ${frame.compare.left.value} ${frame.compare.op} ${frame.compare.right.label} ${frame.compare.right.value}. ${frame.compare.verdict}`}</output>}
    {frame.phase === 'done'
      ? <output aria-label="Answer">{`Longest rising run: ${frame.result}`}</output>
      : <output aria-label="Window">{`Window ${frame.l}…${frame.r}, length ${frame.r - frame.l + 1} · best ${frame.best}`}</output>}
  </section>
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run) return <p>Run the input to see this scene.</p>
  const steps = getLearningSteps({ scene, run })
  const list = beat ? [beat] : steps
  if (!list.length) return <p>This scene does not run for the current input.</p>
  return <>{list.map((item, index) => <Beat key={index} item={item} run={run} />)}</>
}
