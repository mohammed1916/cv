// Scenes for the guided story. Every picture is drawn from the trace frames of the same run the walkthrough uses.
import { pointCount } from './algorithm'

// Scene order follows the code: read the rectangles, count and store prefix sums, draw k,
// find its rectangle, map the offset to a column and row, then return the point.
export const learningScenes = [
  { id: 'input-rects', title: 'The rectangles', description: 'The input is a list of disjoint rectangles on the integer grid.' },
  { id: 'build-count', title: 'Count each rectangle', description: 'Each rectangle contributes its lattice points, border included.' },
  { id: 'build-prefix', title: 'Store prefix sums', description: 'A running total says how many points lie up to each rectangle.' },
  { id: 'draw-k', title: 'Draw k', description: 'One random index in [0, total) stands for one lattice point.' },
  { id: 'search-prefix', title: 'Find the rectangle', description: 'The first prefix sum above k names the rectangle that holds the point.' },
  { id: 'offset-inside', title: 'Offset inside the rectangle', description: 'Subtract the earlier points, then split the offset into a column and a row.' },
  { id: 'result-point', title: 'Return the point', description: 'Add the rectangle corner back to the column and row.' },
  { id: 'done', title: 'Finished', description: 'Every requested pick has been drawn.' },
]

// Which trace frames each scene replays. A frame is one beat, so the narration is the frame's own reason.
const SCENE_FRAMES = {
  'input-rects': f => f.phase === 'start',
  'build-count': f => f.phase === 'build' && f.activeLine === 4,
  'build-prefix': f => f.phase === 'build' && (f.activeLine === 5 || f.activeLine === 3),
  'draw-k': f => f.phase === 'draw',
  'search-prefix': f => f.phase === 'search',
  'offset-inside': f => f.phase === 'offset',
  'result-point': f => f.phase === 'result',
  'done': f => f.phase === 'done',
}

// Narration beats for one scene. Each beat carries its frame, so the scene draws the state at that step.
export function getLearningSteps({ scene, run }) {
  if (!run || !SCENE_FRAMES[scene.id]) return []
  const title = learningScenes.find(item => item.id === scene.id)?.title ?? scene.title
  return run.frames.filter(SCENE_FRAMES[scene.id]).map(frame => ({ title, narration: frame.why, frame }))
}

// Bounding box of all rectangles, used to draw the grid in one coordinate frame.
function boundsOf(rects) {
  return rects.reduce((box, [x1, y1, x2, y2]) => ({
    minX: Math.min(box.minX, x1), minY: Math.min(box.minY, y1),
    maxX: Math.max(box.maxX, x2), maxY: Math.max(box.maxY, y2),
  }), { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity })
}

// The grid of rectangles. Each lattice point is a unit cell; drawn points and the current point are marked.
function RectMap({ rects, activeRect = null, points = [], current = null }) {
  const b = boundsOf(rects)
  const W = b.maxX - b.minX + 1
  const H = b.maxY - b.minY + 1
  const cx = x => x - b.minX + 0.5
  const cy = y => b.maxY - y + 0.5
  return <svg role="img" aria-label="Rectangle map" viewBox={`0 0 ${W} ${H}`}
    style={{ width: '100%', maxWidth: 360, height: 'auto', background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 6 }}>
    {rects.map(([x1, y1, x2, y2], index) => <g key={index}>
      <rect x={x1 - b.minX} y={b.maxY - y2} width={x2 - x1 + 1} height={y2 - y1 + 1}
        fill={index === activeRect ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.1)'} stroke="#8b5cf6"
        strokeWidth={index === activeRect ? 0.12 : 0.06} />
      <text x={x1 - b.minX + 0.2} y={b.maxY - y2 + 0.8} fontSize={0.7} fill="#4c1d95">R{index}</text>
    </g>)}
    {points.map((p, index) => <circle key={index} cx={cx(p[0])} cy={cy(p[1])} r={0.22} fill="#94a3b8" />)}
    {current && <circle cx={cx(current[0])} cy={cy(current[1])} r={0.35} fill="#f59e0b" stroke="#92400e" strokeWidth={0.08} />}
  </svg>
}

// Prefix sums as a bar over [0, total). Built segments are solid, the rest are empty outlines.
function PrefixBar({ rects, prefix, total, active = null, k = null }) {
  return <div>
    <div aria-label="Prefix sums" style={{ position: 'relative', height: 30, background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 4, overflow: 'hidden' }}>
      {rects.map((rect, index) => {
        const built = index < prefix.length
        const left = index === 0 ? 0 : (prefix[index - 1] ?? 0)
        const width = built ? pointCount(rect) : 0
        return <div key={index} style={{
          position: 'absolute', top: 0, bottom: 0, left: `${(left / total) * 100}%`, width: `${(width / total) * 100}%`,
          background: index === active ? '#c4b5fd' : '#ede9fe', borderRight: '1px solid #8b5cf6',
          fontSize: 10, fontWeight: 700, color: '#4c1d95', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', whiteSpace: 'nowrap',
        }}>{built ? `R${index}` : ''}</div>
      })}
      {k !== null && <div style={{ position: 'absolute', top: -4, bottom: -4, left: `${(k / total) * 100}%`, width: 3, background: '#f59e0b' }} />}
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'monospace', fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>
      <span>0</span><span>total {total}</span>
    </div>
  </div>
}

// The lattice points of one rectangle, row by row. The offset cell is highlighted with its column and row.
function RectGrid({ rect, offset, width }) {
  const [x1, y1] = rect
  const height = pointCount(rect) / width
  const cell = Math.max(4, Math.min(14, Math.floor(320 / width)))
  return <div style={{ overflowX: 'auto' }}>
    <div aria-label="Points of the rectangle" style={{ display: 'grid', gridTemplateColumns: `repeat(${width}, ${cell}px)`, gap: 1, width: 'max-content' }}>
      {Array.from({ length: pointCount(rect) }, (_, i) => <span key={i} style={{
        width: cell, height: cell, borderRadius: 2,
        background: i === offset ? '#f59e0b' : i < offset ? '#c4b5fd' : 'var(--surface2)',
      }} title={`(${x1 + (i % width)}, ${y1 + Math.floor(i / width)})`} />)}
    </div>
    <small style={{ color: 'var(--text-muted)' }}>{height} row{height === 1 ? '' : 's'} of {width} points. Row 0 is the top row here, at y = {y1}; the offset counts along each row.</small>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames.find(SCENE_FRAMES[scene.id])
  if (!frame || !run) return <p>This step does not run for the current input.</p>
  const rects = run.input.rects
  const total = rects.reduce((sum, rect) => sum + pointCount(rect), 0)

  if (scene.id === 'input-rects') return <>
    <RectMap rects={rects} />
    <ul>{rects.map((rect, i) => <li key={i}>R{i}: x from {rect[0]} to {rect[2]}, y from {rect[1]} to {rect[3]}</li>)}</ul>
  </>

  if (scene.id === 'build-count') {
    const [x1, y1, x2, y2] = rects[frame.activeRect]
    return <>
      <RectMap rects={rects} activeRect={frame.activeRect} />
      <p><output>({x2 - x1 + 1}) × ({y2 - y1 + 1}) = {pointCount(rects[frame.activeRect])}</output> lattice points in R{frame.activeRect}.</p>
    </>
  }

  if (scene.id === 'build-prefix') return <>
    <PrefixBar rects={rects} prefix={frame.prefix} total={total} active={frame.prefix.length - 1} />
    <p>Prefix sum {frame.prefix.length - 1}: <output>{frame.prefix[frame.prefix.length - 1]}</output></p>
  </>

  if (scene.id === 'draw-k') return <>
    <PrefixBar rects={rects} prefix={frame.prefix} total={total} k={frame.k} />
    <p>k = <output>{frame.k}</output>, drawn from [0, {total}). Every point owns one index, so each point is equally likely.</p>
  </>

  if (scene.id === 'search-prefix') return <>
    <PrefixBar rects={rects} prefix={frame.prefix} total={total} active={frame.r} k={frame.k} />
    <p>{frame.compare
      ? <>Test: <output>{frame.compare.left.label} {frame.compare.left.value} {frame.compare.op} {frame.compare.right.label} {frame.compare.right.value}</output>, true for R{frame.r}.</>
      : null}</p>
    <p>{frame.r > 0 ? `R0 to R${frame.r - 1} end at or below k, so k is past them.` : 'k lies inside the first rectangle.'}</p>
  </>

  if (scene.id === 'offset-inside') {
    const rect = rects[frame.r]
    if (!frame.width) return <>
      <RectMap rects={rects} activeRect={frame.r} />
      <p>offset = k − base = {frame.k} − {frame.base} = <output>{frame.offset}</output> inside R{frame.r}.</p>
    </>
    return <>
      <RectGrid rect={rect} offset={frame.offset} width={frame.width} />
      <p>offset {frame.offset}: column <output>{frame.offset % frame.width}</output>, row <output>{Math.floor(frame.offset / frame.width)}</output>.</p>
    </>
  }

  if (scene.id === 'result-point') return <>
    <RectMap rects={rects} activeRect={frame.r} points={frame.points.slice(0, -1)} current={frame.point} />
    <p>Point <output>({frame.point[0]}, {frame.point[1]})</output>: R{frame.r}'s corner plus the column and row.</p>
  </>

  return <>
    <RectMap rects={rects} points={frame.points} />
    <p>{frame.points.length} points drawn so far. Each point came from one random index.</p>
  </>
}
