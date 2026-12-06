// Guided-story scenes for Problem 219. Every picture is drawn from the trace frames of the same run.
// Each frame already holds the window before the step, the current index, the match and the removed index.

const PHASE_TEXT = {
  'rule-distance': 'Two equal values count only when their indices differ by at most k. Equal values that are farther apart do not count.',
  'window-check': 'For index i, compare nums[i] with the values of the indices still held in the window. The window holds only the last k indices.',
  'window-add': 'No duplicate was found, so index i joins the window. Its value can now match a later index.',
  'window-slide': 'If the window holds more than k indices, the oldest one can never be within distance k of a later index, so it is removed.',
  'duplicate-found': 'An index in the window holds the same value, and the distance is within k. The answer is true and the loop stops.',
  'no-duplicate': 'Every index has been checked and no equal pair lies within distance k. The answer is false.',
}

// Shows the array with the current window highlighted. Each tile is one index.
function ArrayStrip({ frame }) {
  const inWindow = new Set(frame.window)
  return <div aria-label="Array with window" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
    {frame.nums.map((value, index) => {
      const hot = index === frame.i
      const match = index === frame.match
      const removed = index === frame.removed
      const background = match ? '#fca5a5' : inWindow.has(index) ? '#dbeafe' : 'var(--surface)'
      return <span key={index} style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: 'center', minWidth: 40, padding: '4px 6px',
        borderRadius: 6, fontFamily: 'monospace', color: 'var(--text, #0f172a)', background,
        border: removed ? '1px dashed var(--border)' : `${hot ? 2 : 1}px solid ${hot ? '#f59e0b' : match ? '#b91c1c' : inWindow.has(index) ? '#2563eb' : 'var(--border)'}`,
        opacity: removed ? 0.55 : 1,
      }}>
        <small style={{ fontSize: '0.7em' }}>{index}</small>
        <strong>{value}</strong>
        {removed && <small style={{ fontSize: '0.7em' }}>leaves</small>}
      </span>
    })}
  </div>
}

// The window as chips, showing index and value. An empty window is stated plainly.
function WindowChips({ frame }) {
  return <div aria-label="Window indices" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', alignItems: 'center', margin: '8px 0' }}>
    <span>Window ({frame.window.length} held, k = {frame.k}):</span>
    {frame.window.length === 0 ? <em>empty</em>
      : frame.window.map(index => <span key={index} style={{ padding: '2px 8px', border: '1px solid #2563eb', borderRadius: 4, background: '#dbeafe', color: '#1e3a8a', fontFamily: 'monospace' }}>{index}: {frame.nums[index]}</span>)}
  </div>
}

// The current value is compared against each window value. Matches are highlighted.
function CompareLine({ frame }) {
  if (frame.i < 0 || frame.value === null) return null
  return <p>
    Current: nums[{frame.i}] = <output>{frame.value}</output>.
    {frame.window.length > 0 && <> Window values: {frame.window.map(index => `nums[${index}] = ${frame.nums[index]}`).join(', ')}.</>}
    {frame.match !== null && frame.match !== undefined && <> Match at index {frame.match}, distance {frame.i - frame.match} &lt;= k = {frame.k}.</>}
  </p>
}

// The size test that decides whether the oldest index leaves the window.
function SizeTest({ frame }) {
  if (frame.phase !== 'slide' || !frame.compare) return null
  return <p>Window size test: <output>{frame.compare.left.value} {frame.compare.op} {frame.compare.right.value}</output>. {frame.compare.verdict}</p>
}

// Chooses the scene from the beat's frame. The frame is the one the walkthrough step describes.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return null
  const text = PHASE_TEXT[scene.id]
  return <section aria-label={scene.title} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
    {text && <p>{text}</p>}
    {scene.id === 'rule-distance' && <p>Here k = {frame.k}. Indices further apart than k cannot form a valid pair.</p>}
    <ArrayStrip frame={frame} />
    <WindowChips frame={frame} />
    <CompareLine frame={frame} />
    <SizeTest frame={frame} />
    <p role="status">{frame.message}</p>
  </section>
}

// One walkthrough step per frame of the scene's kind, drawn from the run. Narration is the frame's own reason.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const pick = {
    'rule-distance': () => run.frames.slice(0, 1),
    'window-check': () => run.frames.filter(frame => frame.phase === 'check'),
    'window-add': () => run.frames.filter(frame => frame.phase === 'add'),
    'window-slide': () => run.frames.filter(frame => frame.phase === 'slide'),
    'duplicate-found': () => run.frames.filter(frame => frame.phase === 'match'),
    'no-duplicate': () => run.frames.filter(frame => frame.phase === 'done'),
  }[scene.id]
  if (!pick) return []
  const frames = pick()
  if (frames.length === 0) return []
  return frames.map(frame => ({
    title: scene.title,
    narration: `${PHASE_TEXT[scene.id]} ${frame.why}`,
    frame,
  }))
}
