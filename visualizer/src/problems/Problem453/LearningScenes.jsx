// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each column is one array element. Its bar rises above the target line by the number of moves it needs.

const PHASE_OF_SCENE = {
  start: 'start',
  found_min: 'found_min',
  calculating: 'calculating',
  updated: 'updated',
  done: 'done',
}

// One beat per trace frame of the scene's phase. The narration is the frame's own explanation.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return []
  const frames = run.frames.filter(frame => frame.phase === phase)
  return frames.map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

// Draws the columns for one frame. The target line is the baseline; a column's bar is its distance above it.
function Columns({ frame, highlightAdded }) {
  const { nums, target, current, diffs } = frame
  const top = Math.max(1, ...nums.map(value => (target === null ? 0 : value - target)))
  const barHeight = height => `${Math.round((height / top) * 110)}px`
  return <div aria-label="Array columns" style={{ display: 'flex', gap: 8, alignItems: 'flex-end', flexWrap: 'wrap', minHeight: 170, padding: 8, borderRadius: 6, background: 'var(--surface)' }}>
    {nums.map((value, i) => {
      const known = target !== null
      const diff = known ? value - target : null
      const isCurrent = i === current
      const isAdded = highlightAdded && diffs[i] !== null
      const background = isCurrent ? '#fef9c3' : isAdded ? '#f0fdf4' : 'var(--surface)'
      const border = isCurrent ? '2px solid #eab308' : isAdded ? '1px solid #22c55e' : '1px solid var(--border)'
      const barColor = isCurrent ? '#eab308' : isAdded ? '#22c55e' : '#60a5fa'
      return <div key={i} role="listitem" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, minWidth: 46, padding: '6px 4px', borderRadius: 6, border, background, color: '#0f172a' }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: '#15803d', minHeight: 14 }}>{known ? diff : ''}</span>
        <div style={{ display: 'flex', alignItems: 'flex-end', height: 120, width: '100%', justifyContent: 'center', borderBottom: '2px dashed #64748b' }}>
          {known && diff > 0 && <div style={{ width: 28, height: barHeight(diff), borderRadius: '3px 3px 0 0', background: barColor }} />}
        </div>
        <span style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700 }}>{value}</span>
      </div>
    })}
  </div>
}

function Snapshot({ frame, highlightAdded = false }) {
  return <>
    <Columns frame={frame} highlightAdded={highlightAdded} />
    <p>{frame.target === null ? 'Target not chosen yet.' : <>Target line = <output>{frame.target}</output>, the smallest value.</>}</p>
    <p>Total moves so far: <output>{frame.moves}</output></p>
  </>
}

const SCENE_LEAD = {
  start: 'One move raises all but one element by 1, which is the same as lowering the left-out element relative to the rest. The array is read as given before any distance is measured.',
  found_min: 'The target line is drawn at the smallest value, because no element can go below it.',
  calculating: 'The highlighted column is the element being measured. Its bar is how far it sits above the target line, and that height is its number of moves.',
  updated: 'The green columns have been added. The running total grows by each one and never counts an element twice.',
  done: 'Every column has been measured. The total is the sum of all the bars, and that is the answer.',
}

export default function LearningScenes({ scene, run }) {
  const phase = PHASE_OF_SCENE[scene.id]
  if (!phase) return <p>{scene.title}</p>
  const frames = run.frames.filter(frame => frame.phase === phase)
  if (!frames.length) return <p>This step does not run for the current input.</p>

  if (phase === 'calculating' || phase === 'updated') {
    return <>
      <p>{SCENE_LEAD[phase]}</p>
      <ol>{frames.map((frame, index) => <li key={index}>
        <Snapshot frame={frame} highlightAdded />
      </li>)}</ol>
    </>
  }

  const frame = frames[frames.length - 1]
  return <>
    <p>{SCENE_LEAD[phase]}</p>
    <Snapshot frame={frame} highlightAdded={phase === 'done'} />
  </>
}
