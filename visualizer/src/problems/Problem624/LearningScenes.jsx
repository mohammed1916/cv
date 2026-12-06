// Scenes for the guided story. Every beat is one real frame of the trace built by buildTrace in algorithm.js.

const PHASE_NOTE = {
  start: 'Only the first array exists yet, so its two extremes are the whole earlier range.',
  compare: 'Only two gaps are checked: the earlier smallest against this array\'s largest, and the earlier largest against this array\'s smallest.',
  update: 'The earlier range is widened to cover this array before the next one is considered.',
  done: 'No later array is left, so the running best is the answer.',
}

const W = 560
const ROW = 30

// One bar per array from its minimum to its maximum on a shared axis. The current array is
// highlighted, and the earlier smallest and largest are drawn as dashed guides.
function RangeChart({ arrays, current, lo, hi }) {
  const all = arrays.flat()
  const min = Math.min(...all), max = Math.max(...all)
  const span = Math.max(1, max - min)
  const x = v => 70 + ((v - min) / span) * (W - 110)
  const height = arrays.length * ROW + 44
  return <svg role="img" aria-label="Value range of each array" viewBox={`0 0 ${W} ${height}`} width="100%" style={{ maxWidth: W, display: 'block' }}>
    {lo !== null && hi !== null && <g aria-label="Earlier smallest and largest">
      <line x1={x(lo)} x2={x(lo)} y1={8} y2={height - 22} stroke="var(--primary)" strokeDasharray="4 3" />
      <line x1={x(hi)} x2={x(hi)} y1={8} y2={height - 22} stroke="var(--primary)" strokeDasharray="4 3" />
      <text x={x(lo)} y={height - 6} textAnchor="middle" fill="var(--text)" fontSize={11}>lo {lo}</text>
      <text x={x(hi)} y={height - 6} textAnchor="middle" fill="var(--text)" fontSize={11}>hi {hi}</text>
    </g>}
    {arrays.map((a, i) => {
      const y = 16 + i * ROW
      const isCur = i === current
      const a0 = Math.min(...a), a1 = Math.max(...a)
      return <g key={i} data-array={i}>
        <text x={8} y={y + 12} fill="var(--text)" fontSize={13} fontFamily="monospace">array {i}</text>
        <line x1={x(a0)} x2={x(a1)} y1={y + 8} y2={y + 8} stroke={isCur ? 'var(--primary)' : 'var(--text)'} strokeWidth={isCur ? 8 : 4} strokeLinecap="round" />
        <text x={x(a0) - 4} y={y + 12} textAnchor="end" fill="var(--text)" fontSize={11}>{a0}</text>
        <text x={x(a1) + 4} y={y + 12} fill="var(--text)" fontSize={11}>{a1}</text>
      </g>
    })}
  </svg>
}

function Explain({ step }) {
  return <>
    {step.message && <p>{step.message}</p>}
    {step.why && <p>{step.why}</p>}
    {step.compare && <p>
      Gap lo to max: <strong>{step.compare.left.value}</strong> · gap hi to min: <strong>{step.compare.right.value}</strong>. {step.compare.verdict}
    </p>}
  </>
}

// Beats are built from trace frames. A scene id that matches a trace phase gets only those frames;
// any other scene id gets the full sequence so nothing is hidden.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return []
  const phase = PHASE_OF_SCENE[scene.id]
  const frames = phase ? run.frames.filter(frame => frame.phase === phase) : run.frames
  if (!frames.length) {
    return [{ title: scene.title, narration: PHASE_NOTE[phase] ?? 'This input has no step for this scene.', frame: null }]
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${PHASE_NOTE[frame.phase] ?? ''}`.trim(),
    frame,
  }))
}

const PHASE_OF_SCENE = {
  'first-array': 'start',
  'compare-arrays': 'compare',
  'widen-range': 'update',
  'final-answer': 'done',
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? beat?.step ?? (run ? run.frames.at(-1) : null)
  if (!run || !frame) return <p>Enter valid input to see this scene.</p>
  const current = frame.array ?? 0
  const lo = frame.lo ?? null
  const hi = frame.hi ?? null
  return <>
    <RangeChart arrays={run.input} current={current} lo={lo} hi={hi} />
    <output aria-label="Tracked range" style={{ display: 'block', color: 'var(--text)', marginTop: 8 }}>
      Earlier range: [{lo ?? '—'}, {hi ?? '—'}] · best {frame.best === null || frame.best === undefined || frame.best === -Infinity ? '—' : frame.best}
      {frame.pair ? ` · pair ${frame.pair.join(' and ')}` : ''}
    </output>
    <Explain step={frame} />
  </>
}
