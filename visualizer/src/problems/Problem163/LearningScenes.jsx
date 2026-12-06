// Scenes for the guided story. Every picture is drawn from the frames of the same run the walkthrough uses.
// Each scene groups the frames of one code block, so the picture always matches the line being read.

const SCENES = [
  { id: 'start', title: 'Set prev', phases: ['init'], text: 'prev starts one below lower. Every gap is measured from there.' },
  { id: 'read', title: 'Read and compare', phases: ['scan', 'skip', 'stop'], text: 'Each number is compared with the range. Numbers below lower are skipped, and the first number above upper stops the scan.' },
  { id: 'gap', title: 'Record a gap', phases: ['gap'], text: 'When the number jumps past prev + 1, the integers between them are missing, so that range is recorded.' },
  { id: 'advance', title: 'Advance prev', phases: ['advance'], text: 'The number is in the list, so everything up to it is covered. prev moves to it.' },
  { id: 'tail', title: 'Tail gap', phases: ['tail'], text: 'After the scan, any integers from prev + 1 up to upper are missing too.' },
  { id: 'done', title: 'Complete', phases: ['done'], text: 'Every recorded range is returned in ascending order.' },
]

const sceneById = id => SCENES.find(scene => scene.id === id)

// Parses a recorded range string such as "4" or "7->9" back into numbers.
const parseRange = text => {
  const [low, high = low] = String(text).split('->').map(Number)
  return { low, high }
}

// Proportional number line from lower to upper. Covered numbers are dots, recorded ranges are shaded,
// the gap being recorded is highlighted, and the prev cursor marks the last covered value.
function NumberLine({ frame }) {
  const { lower, upper, nums, prev, num, gap, ranges } = frame
  const span = upper - lower || 1
  const clamp = value => Math.min(100, Math.max(0, value))
  const at = value => clamp(((value - lower) / span) * 100)
  const width = (low, high) => Math.max(at(high) - at(low), 0.6)
  const inside = value => value >= lower && value <= upper
  const cursor = at(prev)
  return <div role="img" aria-label={`Number line from ${lower} to ${upper}`} style={{ position: 'relative', height: 72, margin: '22px 14px 24px', borderBottom: '2px solid var(--border)' }}>
    <span style={{ position: 'absolute', bottom: -20, left: 0, fontSize: 11, color: 'var(--text-muted)' }}>{lower}</span>
    <span style={{ position: 'absolute', bottom: -20, right: 0, fontSize: 11, color: 'var(--text-muted)' }}>{upper}</span>
    {ranges.map(text => {
      const { low, high } = parseRange(text)
      return <div key={`done-${text}`} title={text} style={{ position: 'absolute', top: 26, height: 20, left: `${at(low)}%`, width: `${width(low, high)}%`, minWidth: 3, background: '#fef3c7', border: '1px solid #d97706', borderRadius: 3 }} />
    })}
    {gap && <div title={`Recording ${gap.low}->${gap.high}`} style={{ position: 'absolute', top: 26, height: 20, left: `${at(gap.low)}%`, width: `${width(gap.low, gap.high)}%`, minWidth: 3, background: '#f59e0b', border: '1px solid #92400e', borderRadius: 3 }} />}
    {nums.filter(inside).map(value => {
      const isCurrent = value === num
      return <div key={value} title={String(value)} style={{ position: 'absolute', top: isCurrent ? 52 : 56, left: `${at(value)}%`, width: isCurrent ? 16 : 12, height: isCurrent ? 16 : 12, marginLeft: isCurrent ? -8 : -6, borderRadius: '50%', background: isCurrent ? '#22c55e' : '#0ea5e9', border: `1px solid ${isCurrent ? '#15803d' : '#0369a1'}` }}>
        <span style={{ position: 'absolute', top: -18, left: '50%', transform: 'translateX(-50%)', fontSize: 11, whiteSpace: 'nowrap' }}>{value}</span>
      </div>
    })}
    <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${cursor}%`, borderLeft: '2px dashed #7c3aed' }}>
      <span style={{ position: 'absolute', top: -16, left: 4, fontSize: 11, color: '#6d28d9', whiteSpace: 'nowrap' }}>prev {prev}</span>
    </div>
  </div>
}

// The one-line comparison the frame makes, when it makes one.
function Comparison({ compare }) {
  if (!compare) return null
  return <p style={{ margin: '4px 0', fontFamily: 'monospace', fontSize: 13 }}>
    {compare.left.label} = {compare.left.value} {compare.op} {compare.right.label} = {compare.right.value}: <output>{compare.verdict}</output>
  </p>
}

// Shows one frame of the step: the number line, the comparison, and the frame's own explanation.
function FrameView({ frame }) {
  return <li style={{ marginBottom: 12 }}>
    <p style={{ margin: '0 0 6px' }}>{frame.message}</p>
    <NumberLine frame={frame} />
    <Comparison compare={frame.compare} />
    <p style={{ margin: '4px 0', fontSize: 13, color: 'var(--text-muted)' }}>{frame.why}</p>
  </li>
}

// Returns the frames of one scene. Each frame becomes one step, so the walkthrough can move through them.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const spec = sceneById(scene.id)
  if (!spec) return []
  return run.frames
    .filter(frame => spec.phases.includes(frame.phase))
    .map(frame => ({ title: scene.title ?? spec.title, narration: `${spec.text} ${frame.message}`, frame }))
}

export default function LearningScenes({ scene, run }) {
  const spec = sceneById(scene.id)
  if (!spec) return <p>{scene.title}</p>
  if (!run) return <p>{spec.text}</p>
  const frames = run.frames.filter(frame => spec.phases.includes(frame.phase))
  return <>
    <p>{spec.text}</p>
    {frames.length === 0
      ? <p><em>This step does not run for the current input.</em></p>
      : <ol style={{ listStyle: 'none', padding: 0, margin: 0 }}>{frames.map((frame, index) => <FrameView key={index} frame={frame} />)}</ol>}
  </>
}
