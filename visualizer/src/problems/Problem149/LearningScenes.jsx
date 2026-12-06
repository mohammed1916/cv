// Guided-story scenes for Problem 149. Every picture is drawn from the frames of the same run the walkthrough uses.
import { reduceDirection } from './algorithm'

const W = 260
const H = 220
const PAD = 28

// Each scene shows the trace frames of one phase of the code.
const PHASE_BY_SCENE = {
  'impl-start': 'start',
  'impl-anchor': 'anchor',
  'impl-pair': 'pair',
  'impl-direction': 'direction',
  'impl-count': 'count',
  'impl-done': 'done',
}

const SCENE_TEXT = {
  'impl-start': 'Any one or two points already lie on a common line, so the best count starts at min(n, 2) before any pair is checked.',
  'impl-anchor': 'Each point takes a turn as the anchor. Its direction table starts empty, and only the points after it are paired with it.',
  'impl-pair': 'The offset from the anchor to a later point is found by subtracting coordinates. Points before the anchor were already handled as anchors, so each line is counted once.',
  'impl-direction': 'Offsets that point the same way get the same key. The gcd of the two parts is removed, and the sign is fixed so that opposite offsets match.',
  'impl-count': 'The key\'s bucket goes up by one. With the anchor, the bucket gives a line of that many points, and that count is compared with the best so far.',
  'impl-done': 'Every anchor has been checked, so the best count over all of them is the answer.',
}

// Scene order used by the story. A scene with no frames in the run falls back to its description.
export const SCENE_IDS = Object.keys(PHASE_BY_SCENE)

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const phase = PHASE_BY_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }))
}

// Maps integer coordinates into the plot box. A flat axis is centred so a horizontal or vertical line still draws.
function plotPoints(points) {
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const minX = Math.min(...xs)
  const minY = Math.min(...ys)
  const rangeX = Math.max(...xs) - minX || 1
  const rangeY = Math.max(...ys) - minY || 1
  return points.map(([x, y]) => [
    PAD + ((x - minX) / rangeX) * (W - 2 * PAD),
    H - PAD - ((y - minY) / rangeY) * (H - 2 * PAD),
  ])
}

function PointPlot({ points, frame }) {
  const svg = plotPoints(points)
  const anchor = frame.anchor
  const hasAnchor = anchor >= 0
  const sameLine = new Set()
  if (hasAnchor && frame.key) {
    const [ax, ay] = points[anchor]
    points.forEach(([x, y], index) => {
      if (index > anchor && reduceDirection(x - ax, y - ay).key === frame.key) sameLine.add(index)
    })
  }
  const [ox, oy] = hasAnchor ? svg[anchor] : [0, 0]
  const hasPartner = hasAnchor && frame.other >= 0
  const [ddx, ddy] = hasPartner ? [svg[frame.other][0] - ox, svg[frame.other][1] - oy] : [0, 0]
  const reach = Math.max(W, H) * 3
  return <section aria-label="Point plot">
    <svg width={W} height={H} role="img" aria-label="Points, with the anchor and the current direction" style={{ maxWidth: '100%' }}>
      <defs><clipPath id="lp149-clip"><rect x={0} y={0} width={W} height={H} /></clipPath></defs>
      {frame.key && hasPartner && <line x1={ox - ddx * reach} y1={oy - ddy * reach} x2={ox + ddx * reach} y2={oy + ddy * reach}
        stroke="var(--primary)" strokeWidth={2} strokeDasharray="5 4" clipPath="url(#lp149-clip)" />}
      {svg.map(([cx, cy], index) => {
        const isAnchor = index === anchor
        const isPartner = index === frame.other
        const isOn = sameLine.has(index)
        const fill = isAnchor ? 'var(--primary)' : isPartner ? 'var(--text)' : isOn ? 'var(--primary)' : 'var(--surface)'
        return <g key={index}>
          <circle cx={cx} cy={cy} r={isAnchor ? 9 : isPartner || isOn ? 7 : 5} fill={fill} stroke="var(--border)" />
          <text x={cx + 9} y={cy - 5} fontSize={11} fill="var(--text)">{index}</text>
        </g>
      })}
    </svg>
    <p><small>Large dot: anchor. Outlined dot: the later point being paired. Filled: same direction from the anchor.</small></p>
  </section>
}

function DirectionTable({ frame }) {
  const buckets = frame.buckets ?? []
  return <section aria-label="Direction table">
    <p>Direction table for anchor {frame.anchor >= 0 ? `pt${frame.anchor}` : '(none yet)'}</p>
    {buckets.length === 0
      ? <small>no later points counted yet</small>
      : <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {buckets.map(bucket => <li key={bucket.key} style={{ fontWeight: bucket.key === frame.key ? 700 : 400 }}>
          direction {bucket.key}: {bucket.count} later point{bucket.count === 1 ? '' : 's'}, line of {bucket.count + 1}
        </li>)}
      </ul>}
  </section>
}

function Comparison({ frame }) {
  if (!frame.compare) return null
  const { left, right, verdict } = frame.compare
  return <p aria-label="Best comparison">{left.label} {left.value} against {right.label.toLowerCase()} {right.value}. <output>{verdict}</output></p>
}

// Renders the scene for one beat. The beat carries the frame; a scene with no frame shows its description only.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  const points = run?.input
  if (!frame || !Array.isArray(points)) {
    return <p>{SCENE_TEXT[scene?.id] ?? 'This step is not needed for the current input.'}</p>
  }
  return <div>
    <PointPlot points={points} frame={frame} />
    <p><strong>Best so far:</strong> {frame.best}</p>
    {frame.phase === 'pair' || frame.phase === 'direction' || frame.phase === 'count' || frame.phase === 'anchor'
      ? <>
        {frame.rawDx !== undefined && <p>Offset from anchor {frame.anchor}: <output>({frame.rawDx}, {frame.rawDy})</output></p>}
        {frame.key && <p>Reduced direction: <output>{frame.key}</output></p>}
        <DirectionTable frame={frame} />
      </>
      : null}
    <Comparison frame={frame} />
    <p>{frame.why}</p>
  </div>
}
