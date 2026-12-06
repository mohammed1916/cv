// Scenes for the guided story of Problem 725. Every picture and every sentence is read from a real
// trace frame produced by buildTrace, so the highlighted run of nodes always matches the code line.
import IndexedSequence from '../../components/shared/IndexedSequence'

function titleFor(frame) {
  if (frame.phase === 'start') return 'Work out the part sizes'
  if (frame.phase === 'done') return 'Return every part'
  const size = frame.cuts[1] - frame.cuts[0]
  return size === 0 ? `Part ${frame.part} is empty` : `Cut part ${frame.part}`
}

// One beat per trace frame: the frame's message says what changed, and its why says the reason.
export function getLearningSteps({ scene, run } = {}) {
  if (!run?.frames?.length) return []
  return run.frames.map((frame, index) => ({
    title: titleFor(frame),
    narration: `${frame.message} ${frame.why}`,
    frame,
    scene,
    index,
  }))
}

export default function LearningScenes({ beat, run, step }) {
  const frame = beat?.frame ?? step ?? run?.frames?.[run.frames.length - 1]
  if (!run || !frame) return <p role="status">Enter valid input to see this scene.</p>
  const values = run.input.values
  const inCut = i => frame.cuts?.length === 2 && i >= frame.cuts[0] && i < frame.cuts[1]
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <IndexedSequence label="List nodes (the run being cut is marked)" length={values.length}
      active={frame.cuts?.length === 2 && frame.cuts[1] > frame.cuts[0] ? frame.cuts[0] : -1}
      valueAt={i => values[i]} roleAt={i => (inCut(i) ? 'part ' + frame.part : '')} />
    <ol aria-label="Parts cut so far" start={0} style={{ margin: 0 }}>
      {frame.parts.map((part, i) => <li key={i} style={{ fontWeight: i === frame.part && frame.phase === 'cut' ? 700 : 400 }}>
        {`Part ${i}: [${part.join(', ')}]${part.length === 0 ? ' (empty)' : ''}`}
      </li>)}
    </ol>
    {frame.compare && <p aria-label="Comparison" style={{ margin: 0 }}>
      <strong>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}</strong>: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
    <p role="status" style={{ margin: 0 }}>{beat?.narration ?? frame.message}</p>
  </div>
}
