// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { phases } from './algorithm.js'

// Each scene shows the trace frames of one phase. Beats reuse the frame's own narration.
const PHASE_SCENES = new Set(phases.map(phase => phase.id))

const SCENE_TEXT = {
  start: 'Start by reading the points. Nothing has been decided yet, and an empty set is trivially mirrored.',
  bounds: 'Find the smallest and largest x. The outermost points must pair with each other, so their sum fixes the mirror line.',
  index: 'Store every point in a set so that a partner can be looked up in one step.',
  check: 'Reflect the current point across the line. Its partner must be a point at the same height, and the partner is looked up in the set.',
  found: 'The partner is in the set, so this point is matched. The next point is checked.',
  missing: 'The partner is absent, so no vertical line can mirror the set. The loop stops here.',
  done: 'Every point has a partner, so the vertical line x = sum / 2 is a mirror of the whole set.',
}

const W = 320
const H = 170
const PAD = 24

// Shows the points on a plane with the mirror line, the current point and its partner ring.
function PointPlot({ frame }) {
  const pts = frame.points
  const xs = pts.map(p => p[0])
  const ys = pts.map(p => p[1])
  const lo = Math.min(...xs, 0) - 1
  const hi = Math.max(...xs, 0) + 1
  const yLo = Math.min(...ys, 0) - 1
  const yHi = Math.max(...ys, 0) + 1
  const x = v => PAD + ((v - lo) / Math.max(1, hi - lo)) * (W - PAD * 2)
  const y = v => H - PAD - ((v - yLo) / Math.max(1, yHi - yLo)) * (H - PAD * 2)
  const current = frame.currentIdx >= 0 ? pts[frame.currentIdx] : null
  return <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Points and mirror line"
    style={{ width: '100%', maxWidth: W, background: 'var(--surface2)', borderRadius: 6, margin: '6px 0' }}>
    <line x1={PAD} y1={H - PAD} x2={W - PAD} y2={H - PAD} stroke="var(--border)" />
    <line x1={PAD} y1={PAD} x2={PAD} y2={H - PAD} stroke="var(--border)" />
    {frame.sum !== null && <line x1={x(frame.sum / 2)} y1={PAD} x2={x(frame.sum / 2)} y2={H - PAD} stroke="#a855f7" strokeDasharray="4 3" />}
    {pts.map(([px, py], idx) => <circle key={`p-${idx}`} cx={x(px)} cy={y(py)} r={idx === frame.currentIdx ? 7 : 5}
      fill={idx === frame.currentIdx ? '#f59e0b' : '#60a5fa'} />)}
    {frame.partner && <circle cx={x(frame.partner[0])} cy={y(frame.partner[1])} r={6} fill="none"
      stroke={frame.valid === false ? '#dc2626' : '#16a34a'} strokeWidth={2} />}
    {current && <text x={x(current[0]) + 8} y={y(current[1]) - 6} fontSize="10" fill="var(--text)">({current[0]}, {current[1]})</text>}
  </svg>
}

// Lists the stored points, so the set lookup is visible.
function PointSet({ keys }) {
  if (!keys.length) return <p><em>the set is empty</em></p>
  return <div aria-label="Stored points" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '6px 0' }}>
    {keys.map(key => <span key={key} style={{ fontFamily: 'monospace', border: '1px solid var(--border)', borderRadius: 6, padding: '3px 6px', background: 'var(--surface)', color: 'var(--text)' }}>({key})</span>)}
  </div>
}

function FrameCard({ frame }) {
  const sumText = frame.sum === null ? '' : ` Mirror sum = ${frame.sum}.`
  return <li>
    <p>{frame.message}{sumText}</p>
    <PointPlot frame={frame} />
    {frame.keys.length > 0 && <PointSet keys={frame.keys} />}
    {frame.partner && <p>Partner: ({frame.partner[0]}, {frame.partner[1]}) is {frame.valid === false ? 'missing from the set' : 'in the set'}.</p>}
  </li>
}

function ScenePanel({ scene, run }) {
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (!frames.length) return <p>This step does not run for the current input.</p>
  return <>
    <p>{SCENE_TEXT[scene.id]}</p>
    <ol>{frames.map((frame, index) => <FrameCard key={index} frame={frame} />)}</ol>
  </>
}

export function getLearningSteps({ scene, run }) {
  if (!run || !PHASE_SCENES.has(scene.id)) return []
  return run.frames
    .filter(frame => frame.phase === scene.id)
    .map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
}

export default function LearningScenes({ scene, run }) {
  if (PHASE_SCENES.has(scene.id)) return <ScenePanel scene={scene} run={run} />
  if (scene.id === 'input-output' || scene.id === 'expected-answer') {
    return <p>The answer is <output>{String(run.result)}</output> for the points entered.</p>
  }
  return <p>{scene.description || 'This operation is not needed for the current input.'}</p>
}

