// Scenes for the guided story. Every picture is drawn from a real trace frame produced by buildTrace.
const WINDOW = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const LEAVING = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'
const ENTERING = 'color-mix(in srgb, var(--accent, #0d9488) 30%, var(--surface2))'

// Scene ids are matched by keyword so the same scene can serve the story wording and the step wording.
function phaseOfScene(id = '') {
  const name = String(id).toLowerCase()
  if (/start|first|initial|setup/.test(name)) return 'start'
  if (/done|answer|result|average|final/.test(name)) return 'done'
  if (/slide|inspect|update|move|window|step|compare/.test(name)) return 'slide'
  return null
}

// The value strip shows every input value. Window cells are green, the value leaving on the left is red,
// and the value entering on the right is teal. The best window is outlined with a thicker border.
function ValueStrip({ nums, frame }) {
  const { l, r, bestStart, k } = frame
  const bestEnd = bestStart + k - 1
  const leaving = frame.phase === 'slide' ? l - 1 : null
  const entering = frame.phase === 'slide' ? r : null
  return <div role="img" aria-label="Window over the input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {nums.map((value, i) => {
      const inWindow = i >= l && i <= r
      const background = i === entering ? ENTERING : i === leaving ? LEAVING : inWindow ? WINDOW : 'var(--surface)'
      const isBest = i >= bestStart && i <= bestEnd
      return <div key={i} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: isBest ? '2px solid var(--text)' : '1px solid var(--border)', background, opacity: inWindow || i === leaving ? 1 : 0.6 }}>
        <div>{value}</div>
        <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>
          {i === entering ? 'in' : ''}{i === leaving ? 'out' : ''}{!entering && !leaving && inWindow ? 'in' : ''}
        </small>
      </div>
    })}
  </div>
}

// Narration is written here, not copied from the trace. Numbers come from the frame.
function narrationFor(phase, run, frame) {
  const { nums, k } = run.input
  if (phase === 'start') {
    return `Add the first ${k} values to get the starting sum, ${frame.sum}. That window is the best so far, and its average is that sum divided by ${k}.`
  }
  if (phase === 'slide') {
    const entering = nums[frame.r]
    const leaving = nums[frame.l - 1]
    return `The window moves one place right. The value ${entering} enters and the value ${leaving} leaves, so the sum becomes ${frame.sum}. Compare it with the best sum so far, ${frame.compare?.right?.value ?? frame.best}, and keep the larger one.`
  }
  return `No window remains after the last value. The best sum ${frame.best} divided by ${k} gives the answer ${run.result}.`
}

const TITLES = {
  start: 'Sum the first window',
  slide: 'Slide the window',
  done: 'Divide the best sum',
}

// Beats are built from the real trace. A scene picks the frames whose phase it covers.
export function getLearningSteps({ scene, run }) {
  if (!scene || !run?.frames?.length) return []
  const phase = phaseOfScene(scene.id)
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
  return frames.map(frame => ({
    title: phase ? TITLES[phase] : TITLES[frame.phase] ?? scene.title ?? 'Window step',
    narration: narrationFor(frame.phase, run, frame),
    frame,
  }))
}

export default function LearningScenes({ beat, run }) {
  const frame = beat?.frame ?? run?.frames?.at(-1)
  if (!run || !frame) return <p role="status">Enter valid input to see this scene.</p>
  const { nums, k } = run.input
  return <>
    <ValueStrip nums={nums} frame={frame} />
    <p>Window of {k}: indices {frame.l} to {frame.r}. Sum <strong>{frame.sum}</strong>, best <strong>{frame.best}</strong> from index {frame.bestStart}.</p>
    <p role="status">{beat ? narrationFor(frame.phase, run, frame) : 'Choose a step to see the window.'}</p>
  </>
}
