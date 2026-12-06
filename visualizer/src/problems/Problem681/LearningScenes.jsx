// Guided-story scenes for Problem 681. Every beat is drawn from the real trace frames in algorithm.js.

const START_IDS = ['start', 'digits', 'allowed']
const CANDIDATE_IDS = ['candidate', 'candidates', 'try', 'scan', 'compare']
const IMPROVE_IDS = ['improve', 'improved', 'best', 'update']
const DONE_IDS = ['done', 'result', 'answer']

// Map a scene id to the trace frames it shows. Unknown scene ids show every frame in order.
function frameFilter(sceneId) {
  if (START_IDS.includes(sceneId)) return frame => frame.phase === 'start'
  if (CANDIDATE_IDS.includes(sceneId)) return frame => frame.phase === 'candidate'
  if (IMPROVE_IDS.includes(sceneId)) return frame => frame.phase === 'candidate' && frame.improved
  if (DONE_IDS.includes(sceneId)) return frame => frame.phase === 'done'
  return () => true
}

// One beat per matching trace frame. The frame is the trace object itself, so the picture and the text agree.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames)) return []
  const frames = run.frames.filter(frameFilter(scene.id))
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This run has no step of this kind to show.', frame: null }]
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${frame.why}`,
    frame,
  }))
}

const minutesOf = time => Number(time.slice(0, 2)) * 60 + Number(time.slice(3))

// The allowed digits as chips. Digits used by the current candidate are highlighted.
function DigitPool({ digits, candidate }) {
  const used = new Set((candidate ?? '').replace(':', ''))
  return <div role="img" aria-label={`Allowed digits ${digits.join(', ')}`} style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {digits.map(d => {
      const on = used.has(d)
      return <span key={d} style={{ minWidth: 32, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)', border: on ? '2px solid var(--accent, #15803d)' : '1px solid var(--border)', background: on ? 'color-mix(in srgb, var(--accent, #15803d) 18%, var(--surface2))' : 'var(--surface)' }}>{d}</span>
    })}
  </div>
}

// A 24-hour strip. The start time, the candidate and the best so far are marked; the arc shows the forward gap.
function DayStrip({ start, candidate, best }) {
  const W = 480, H = 64, x = m => 10 + (m / 1440) * (W - 20)
  const s = minutesOf(start)
  const mark = (time, color, label, y) => {
    if (!time) return null
    const px = x(minutesOf(time))
    return <g key={label}>
      <line x1={px} y1={22} x2={px} y2={42} style={{ stroke: color, strokeWidth: 3 }} />
      <text x={px} y={y} textAnchor="middle" style={{ fill: color, fontSize: 11, fontFamily: 'monospace' }}>{label} {time}</text>
    </g>
  }
  // Forward span from start to candidate, wrapping past midnight when needed.
  const spans = []
  if (candidate) {
    const c = minutesOf(candidate)
    if (c > s) spans.push([s, c])
    else { spans.push([s, 1440]); spans.push([0, c]) }
  }
  return <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ maxWidth: W }} role="img" aria-label="Position of times within one day">
    <line x1={x(0)} y1={32} x2={x(1440)} y2={32} style={{ stroke: 'var(--border)', strokeWidth: 6 }} />
    {spans.map(([a, b], i) => <line key={i} x1={x(a)} y1={32} x2={x(b)} y2={32} style={{ stroke: 'var(--accent, #15803d)', strokeWidth: 6, opacity: 0.6 }} />)}
    <text x={x(0)} y={60} style={{ fill: 'var(--text-muted)', fontSize: 10 }}>00:00</text>
    <text x={x(1440)} y={60} textAnchor="end" style={{ fill: 'var(--text-muted)', fontSize: 10 }}>24:00</text>
    {mark(start, 'var(--text)', 'now', 14)}
    {best && best !== candidate && mark(best, 'var(--warning, #b8860b)', 'best', 56)}
    {mark(candidate, 'var(--accent, #15803d)', candidate === best ? 'best' : 'try', 14)}
  </svg>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p role="status">Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  return <>
    <p>Starting time: <code>{run.input}</code></p>
    <DigitPool digits={frame.digits} candidate={frame.candidate} />
    <DayStrip start={run.input} candidate={frame.phase === 'start' ? null : frame.candidate} best={frame.phase === 'start' ? null : frame.best} />
    {frame.phase === 'candidate' && <p>Arrangement <code>{frame.candidate}</code> is a valid clock time, <strong>{frame.gap}</strong> minutes ahead.</p>}
    {frame.phase === 'candidate' && frame.compare && <p role="status">{frame.compare.left.label}: <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>. {frame.compare.verdict}</p>}
    {frame.phase === 'candidate' && <p>Best so far: <code>{frame.best}</code></p>}
    {frame.phase === 'done' && <p role="status">Next closest time: <strong>{frame.best}</strong>, {frame.gap} minutes after {run.input}.</p>}
  </>
}
