// Guided-story scenes for Remove Element. Each picture is drawn from one trace frame (frame.arr, frame.i, frame.k),
// so the array shown is exactly the array the code line has just produced.

const PHASE_SCENE = {
  init: 'start',
  check: 'check',
  skip: 'skip',
  place: 'place',
  increment: 'advance',
  done: 'done',
}

const SCENE_TEXT = {
  start: 'Set k to 0. This is the next write slot, and it is where the next kept value will be placed.',
  check: 'Compare nums[i] with val. This decides whether the current value is kept or removed.',
  skip: 'The value equals val, so it is left out. k does not move, because no value was written.',
  place: 'The value differs from val, so it is copied into the write slot nums[k]. Earlier kept values are not disturbed.',
  advance: 'The write slot now holds a kept value, so k moves one place forward to the next free slot.',
  done: 'The scan is finished. The first k slots hold the kept values, in their original order, and k is returned.',
}

// Returns the story beats for one scene. Each beat carries the frame it was drawn from.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const text = SCENE_TEXT[scene.id]
  if (!text) return []
  return run.frames
    .filter(frame => PHASE_SCENE[frame.phase] === scene.id)
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

const CELL = {
  base: { minWidth: 42, padding: '6px', textAlign: 'center', fontFamily: 'monospace', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-flex', flexDirection: 'column', alignItems: 'center' },
  kept: { background: '#dcfce7', borderColor: '#22c55e', color: '#0f172a' },
  match: { background: '#fee2e2', borderColor: '#ef4444', color: '#0f172a' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  current: { outline: '2px solid #f59e0b' },
}

// The array as it stands in this frame. Kept slots (before k) are green, the scanned value is outlined,
// and a value that equals val is red. Every marker is also written as text.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return null
  const { arr, i, k, val, phase } = frame
  const finished = phase === 'done'
  return <div aria-label={`${scene.title} array`} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
    <p style={{ margin: 0 }}>Remove value: <strong>{val}</strong></p>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {arr.map((value, index) => {
        const markers = []
        if (index === i) markers.push('i')
        if (!finished && index === k) markers.push('k')
        const style = {
          ...CELL.base,
          ...(index < k ? CELL.kept : CELL.plain),
          ...(index === i && value === val ? CELL.match : null),
          ...(index === i ? CELL.current : null),
        }
        return <span key={index} style={style}>
          <small>{index}</small>
          <strong>{value}</strong>
          <small style={{ fontWeight: 700, color: '#1e40af', minHeight: 14 }}>{markers.join(' ')}</small>
        </span>
      })}
    </div>
    <p style={{ margin: 0 }}>Kept zone: indices 0 to {k - 1} {k > 0 ? `holds [${arr.slice(0, k).join(', ')}]` : '(empty)'}</p>
    {finished && <p role="status" style={{ margin: 0, fontWeight: 700 }}>Return k = {k}</p>}
  </div>
}
