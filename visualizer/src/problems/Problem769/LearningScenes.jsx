// Guided-story scenes for Problem 769. Every beat wraps one real frame from buildTrace, so the
// permutation highlight, prefix maximum, cuts and chunk count all come from the code that produced them.
import IndexedSequence from '../../components/shared/IndexedSequence'

const LINE_NOTE = {
  start: 'Line 2: the running maximum and the chunk count both start at zero.',
  scan: 'Line 5: fold the current value into the running maximum.',
  cut: 'Line 6: the maximum matches the index, so one more chunk is counted.',
  done: 'Line 8: every index is scanned, so the count is returned.',
}

function titleFor(frame, run) {
  if (frame.phase === 'start') return 'Start the scan'
  if (frame.phase === 'scan') return `Read index ${frame.index} (value ${run.input[frame.index]})`
  if (frame.phase === 'cut') return `Cut after index ${frame.index}`
  return `Answer: ${frame.count} chunk${frame.count === 1 ? '' : 's'}`
}

function narrationFor(frame) {
  const parts = [frame.message]
  if (frame.compare) parts.push(`${frame.compare.left.label} ${frame.compare.left.value} ${frame.compare.op} ${frame.compare.right.label.toLowerCase()} ${frame.compare.right.value}. ${frame.compare.verdict}`)
  if (frame.why) parts.push(frame.why)
  return parts.join(' ')
}

// One beat per trace frame, in trace order.
export function getLearningSteps({ scene, run } = {}) {
  if (!run?.frames?.length) return []
  return run.frames.map((frame, index) => ({
    title: titleFor(frame, run),
    narration: narrationFor(frame),
    frame,
    scene,
    index,
  }))
}

export default function LearningScenes({ beat, step, run }) {
  const frame = beat?.frame ?? step ?? run?.frames?.[run.frames.length - 1]
  if (!run?.input || !frame) return <p role="status">Enter valid input to see this scene.</p>
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <IndexedSequence label="Permutation" length={run.input.length} active={frame.index}
      valueAt={i => run.input[i]} roleAt={i => (frame.cuts.includes(i) ? 'cut' : '')} />
    <output aria-label="Prefix maximum">
      Prefix max: {frame.prefixMax < 0 ? 'n/a' : frame.prefixMax} | Cuts after: {frame.cuts.length ? frame.cuts.join(', ') : 'none'} | Chunks: {frame.count}
    </output>
    {frame.compare && <p aria-label="Comparison" style={{ margin: 0 }}>
      <strong>{frame.compare.left.label} {frame.compare.op} {frame.compare.right.label}</strong>: {frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}. {frame.compare.verdict}
    </p>}
    {LINE_NOTE[frame.phase] && <p style={{ margin: 0, fontSize: 12 }}>{LINE_NOTE[frame.phase]}</p>}
    <p role="status" style={{ margin: 0 }}>{beat?.narration ?? frame.message}</p>
  </div>
}
