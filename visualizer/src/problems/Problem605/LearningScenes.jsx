// Scenes for the guided story. Each beat points at a real frame from buildTrace, so the pictures match the solver.

const PLANTED = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const FOCUS = 'color-mix(in srgb, var(--accent, #0d9488) 30%, var(--surface2))'
const BLOCKED = 'color-mix(in srgb, var(--danger, #c0392b) 18%, var(--surface2))'

// One beat per meaningful frame: the start, each planting, the first skip of every run of skips, and the result.
// Consecutive skips share one beat, and its narration reports how many plots that run covers.
export function getLearningSteps({ scene, run } = {}) {
  const frames = run?.frames
  if (!Array.isArray(frames) || frames.length === 0) return []
  const beats = []
  frames.forEach((frame, k) => {
    const previous = frames[k - 1]
    if (frame.phase === 'start') {
      beats.push({
        title: 'Start with the bare bed',
        narration: `No flowers are planted yet, and ${frame.need} are needed. We will walk the plots from the left and plant wherever it is safe.`,
        frame,
      })
    } else if (frame.phase === 'plant') {
      beats.push({
        title: `Plant at plot ${frame.index}`,
        narration: `Plot ${frame.index} has empty plots on both sides, so a flower goes here. The count is now ${frame.planted} of ${frame.need}.`,
        frame,
      })
    } else if (frame.phase === 'skip' && previous?.phase !== 'skip') {
      let end = k
      while (frames[end + 1]?.phase === 'skip') end++
      const span = end - k + 1
      const reason = frame.bed[frame.index] === 1 ? 'is already taken' : 'sits next to a flower'
      beats.push({
        title: span === 1 ? `Skip plot ${frame.index}` : `Skip plots ${frame.index} to ${frames[end].index}`,
        narration: `Plot ${frame.index} ${reason}, so no flower can go there. ${span === 1 ? 'Nothing else is skipped here.' : `The next ${span - 1} plot${span === 2 ? '' : 's'} in this run are skipped too, each for its own blocking reason.`}`,
        frame,
      })
    } else if (frame.phase === 'done') {
      beats.push({
        title: frame.result ? 'Enough room' : 'Not enough room',
        narration: frame.result
          ? `The greedy pass planted ${frame.planted}, which reaches the ${frame.need} requested, so the answer is true.`
          : `The greedy pass could only plant ${frame.planted} before the bed ran out, which is below the ${frame.need} requested, so the answer is false.`,
        frame,
      })
    }
  })
  return beats
}

// Plots as cells. The focused plot gets the accent colour, planted plots are green, and a skipped plot is red.
function Bed({ bed, index, phase }) {
  return (
    <div role="img" aria-label="Flowerbed" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {bed.map((value, i) => {
        const focused = i === index
        const background = focused && phase === 'skip' ? BLOCKED : focused ? FOCUS : value === 1 ? PLANTED : 'var(--surface)'
        return (
          <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: focused ? '2px solid var(--text)' : '1px solid var(--border)', background }}>
            <div>{value === 1 ? 'F' : '.'}</div>
            <small style={{ display: 'block', height: 14, color: 'var(--text-muted)' }}>{i}</small>
          </div>
        )
      })}
    </div>
  )
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run?.frames?.length) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  return (
    <>
      <Bed bed={frame.bed} index={frame.index} phase={frame.phase} />
      <p>Planted <strong>{frame.planted}</strong> of <strong>{frame.need}</strong> needed.</p>
      {frame.phase === 'done'
        ? <p role="status">{frame.result ? 'The requested number fits.' : 'The requested number does not fit.'}</p>
        : <p>Plot under review: {frame.index < 0 ? 'none yet' : frame.index}. Code line {frame.codeLine}.</p>}
    </>
  )
}
