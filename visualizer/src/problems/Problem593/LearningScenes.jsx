// Scenes for the guided story. Every picture is drawn from the trace in algorithm.js.
export const LEARNING_SCENES = [
  { id: 'pairs-inspect', title: 'Measure every pair' },
  { id: 'pairs-sorted', title: 'Sort the six distances' },
  { id: 'shape-check', title: 'Test the square pattern' },
  { id: 'diagonal-reason', title: 'Why the diagonal is double' },
]

const REASON = [
  'Reason first: a square cut along one diagonal makes two right isosceles triangles.',
  'By the Pythagorean theorem, a diagonal d and a side s satisfy d² = s² + s² = 2s².',
  'So the squared diagonal is exactly twice the squared side, which is why the check uses 2 × side.',
]

const FRAME_TEXT = {
  'pairs-inspect': 'Take each of the six pairs of points once and record its squared distance. Squares avoid square roots, so the values stay whole numbers.',
  'pairs-sorted': 'Sorting the six values puts the smallest four first and the largest two last. In a square those should be the four sides and the two diagonals.',
  'shape-check': 'The shape passes only if the smallest value is positive, the first four are equal, the last two are equal, and the last two are twice the smallest.',
}

const PHASE_FOR_SCENE = {
  'pairs-inspect': 'start',
  'pairs-sorted': 'sort',
  'shape-check': 'done',
}

export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (scene.id === 'diagonal-reason') return REASON.map(text => ({ title: scene.title, narration: text }))
  const phase = PHASE_FOR_SCENE[scene.id]
  if (!phase || !run?.frames) return []
  return run.frames.filter(frame => frame.phase === phase).map(frame => ({
    title: scene.title,
    narration: `${FRAME_TEXT[scene.id]} ${frame.message}`,
    frame,
  }))
}

const SIDE = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const DIAG = 'color-mix(in srgb, var(--primary) 30%, var(--surface2))'
const MUTED = 'var(--text-muted)'

// Four points on a small grid. Each of the six pairs is a line; in the sorted view the sides and
// diagonals get their own colours so the grouping is visible on the shape itself.
function PointPlot({ points, pairs, groups }) {
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys)
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const size = 220, pad = 24
  const sx = x => pad + ((x - minX) / span) * (size - 2 * pad)
  const sy = y => size - pad - ((y - minY) / span) * (size - 2 * pad)
  return <svg role="img" aria-label="Four points and their pairwise lines" width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6 }}>
    {pairs.map((pair, i) => {
      const a = points[pair.a], b = points[pair.b]
      const colour = groups ? (groups[i] === 'side' ? '#16a34a' : '#2563eb') : MUTED
      return <line key={`${pair.a}-${pair.b}`} x1={sx(a[0])} y1={sy(a[1])} x2={sx(b[0])} y2={sy(b[1])} stroke={colour} strokeWidth={groups ? 2.5 : 1.5} strokeDasharray={groups && groups[i] === 'diag' ? '5 4' : undefined} />
    })}
    {points.map((p, i) => <g key={i}>
      <circle cx={sx(p[0])} cy={sy(p[1])} r={6} fill="var(--primary, #0891b2)" />
      <text x={sx(p[0]) + 8} y={sy(p[1]) - 8} fontSize={12} fill="var(--text)">{`P${i + 1}`}</text>
    </g>)}
  </svg>
}

function DistanceStrip({ sorted, grouped }) {
  return <div role="img" aria-label="Sorted squared distances" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {sorted.map((pair, i) => {
      const kind = grouped ? (i < 4 ? 'side' : 'diag') : null
      return <div key={i} style={{ minWidth: 72, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', color: 'var(--text)', border: '1px solid var(--border)', background: kind === 'side' ? SIDE : kind === 'diag' ? DIAG : 'var(--surface)' }}>
        <div>{pair.d}</div>
        <small style={{ color: MUTED }}>{`P${pair.a + 1}-P${pair.b + 1}`}</small>
        {kind && <small style={{ display: 'block', fontWeight: 700 }}>{kind === 'side' ? 'side' : 'diagonal'}</small>}
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = sceneRun ?? beat?.run
  const frame = beat?.frame
  if (scene?.id === 'diagonal-reason') {
    return <p role="status">The two diagonals of a square are equal, and each one is √2 times a side. Squared, that is 2 × side².</p>
  }
  if (!frame || !run) return <p role="status">{beat?.narration ?? 'Enter valid input to see this scene.'}</p>
  if (frame.phase === 'start') {
    return <>
      <PointPlot points={run.input} pairs={frame.pairs} />
      <p>Squared distances: {frame.pairs.map(p => `P${p.a + 1}-P${p.b + 1}=${p.d}`).join(', ')}</p>
    </>
  }
  const groupByPair = frame.pairs.map(pair => {
    const rank = frame.sorted.findIndex(s => s.a === pair.a && s.b === pair.b)
    return rank < 4 ? 'side' : 'diag'
  })
  if (frame.phase === 'sort') {
    return <>
      <PointPlot points={run.input} pairs={frame.pairs} groups={groupByPair} />
      <DistanceStrip sorted={frame.sorted} grouped />
    </>
  }
  const c = frame.check ?? {}
  const rows = [
    ['Smallest value is positive', c.positive],
    ['First four values are equal', c.fourEqual],
    ['Last two values are equal', c.diagonalsEqual],
    ['Last two are twice the smallest', c.doubled],
  ]
  return <>
    <PointPlot points={run.input} pairs={frame.pairs} groups={groupByPair} />
    <DistanceStrip sorted={frame.sorted} grouped />
    <ul>{rows.map(([label, ok]) => <li key={label}>{label}: <strong>{ok ? 'yes' : 'no'}</strong></li>)}</ul>
    <p role="status">Result: <strong>{String(frame.result)}</strong></p>
  </>
}
