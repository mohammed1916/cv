// Guided-story scenes for Problem 447. Every picture is drawn from the trace frames of the current run,
// and the code line shown is the line the frame's activeLine points to in the pseudocode.
import { code } from './algorithm.js'

export const SCENE_TEXT = {
  'input-output': 'The input is a list of distinct points on a plane. The output counts ordered triples (i, j, k) of different points where point i is the same distance from point j as from point k. Both j and k are other points, so the pivot never pairs with itself.',
  'intuition-equal-distance': 'Distances are compared as squared distances, which are whole numbers, so equality is exact and no square roots are needed. For a fixed pivot, only points with the same squared distance can pair with each other. Grouping points by that number finds all the matches in one pass.',
  'intuition-two-orders': 'Two points at the same distance from the pivot form a boomerang in two orders, (j, k) and (k, j). That is why each new point adds twice the number of earlier points in its group. Counting pairs this way avoids checking every triple.',
  'chosen-strategy': 'For each pivot, the points are grouped by squared distance in a hash map, and each point is compared only with the group counts already stored. This takes O(n squared) time with one map update per ordered pair. A direct triple loop would take O(n cubed) time.',
}

const IMPLEMENTATION_TEXT = {
  'impl-start': 'Start with zero boomerangs, before any pivot has been chosen.',
  'impl-pivot': 'A new pivot starts with an empty map from squared distance to the number of points at that distance.',
  'impl-measure': 'The squared distance is found from the coordinate differences, so no square root is taken.',
  'impl-count': 'The stored count for this distance is how many earlier points can pair with the new point, and each pairs in two orders.',
  'impl-record': 'The new point is added to its distance group, so later points at this distance can pair with it.',
  'impl-done': 'Every point has been the pivot once, so the running total is the answer.',
}

export const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'start',
  'impl-pivot': frame => frame.phase === 'pivot',
  'impl-measure': frame => frame.phase === 'measure',
  'impl-count': frame => frame.phase === 'count',
  'impl-record': frame => frame.phase === 'record',
  'impl-done': frame => frame.phase === 'done',
}

// Finds the frame the scene shows. For counting, prefer a frame where the distance group is not empty.
function pickFrame(frames, sceneId) {
  const matches = frames.filter(IMPLEMENTATION_FILTERS[sceneId])
  if (sceneId === 'impl-count') return matches.find(frame => frame.compare?.left?.value > 0) ?? matches[0]
  return matches[0]
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (filter) {
    return (run.frames ?? []).filter(filter).map(frame => ({
      title: scene.title,
      narration: `${IMPLEMENTATION_TEXT[scene.id]} ${frame.message}`,
      frame,
    }))
  }
  const text = SCENE_TEXT[scene.id]
  return text ? [{ title: scene.title, narration: text }] : []
}

const sq = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2

const PLANE = 240
const PAD = 22

// The point plane. The pivot is red, the current partner is outlined, earlier points at the same distance are green,
// and the dashed circle has the squared distance as its radius squared.
function PointPlane({ points, pivot, partner, distance, members }) {
  const xs = points.map(p => p[0])
  const ys = points.map(p => p[1])
  const minX = Math.min(...xs, 0)
  const maxX = Math.max(...xs, 0)
  const minY = Math.min(...ys, 0)
  const maxY = Math.max(...ys, 0)
  const span = Math.max(maxX - minX, maxY - minY, 1)
  const scale = (PLANE - PAD * 2) / span
  const px = x => PAD + (x - minX) * scale
  const py = y => PLANE - PAD - (y - minY) * scale
  const hasPivot = pivot !== null && pivot !== undefined
  const hasPartner = partner !== null && partner !== undefined
  return <svg viewBox={`0 0 ${PLANE} ${PLANE}`} width="100%" style={{ maxWidth: PLANE, display: 'block' }} role="img" aria-label="Points on a plane">
    <line x1={PAD} x2={PLANE - PAD} y1={py(0)} y2={py(0)} stroke="var(--border, #d1d5db)" />
    <line x1={px(0)} x2={px(0)} y1={PAD} y2={PLANE - PAD} stroke="var(--border, #d1d5db)" />
    {hasPivot && distance !== null && distance !== undefined && (
      <circle cx={px(points[pivot][0])} cy={py(points[pivot][1])} r={Math.sqrt(distance) * scale}
        fill="none" stroke="#dc2626" strokeDasharray="4 3" opacity="0.5" />
    )}
    {hasPivot && hasPartner && (
      <line x1={px(points[pivot][0])} y1={py(points[pivot][1])} x2={px(points[partner][0])} y2={py(points[partner][1])}
        stroke="#f59e0b" strokeWidth="2" />
    )}
    {points.map((point, index) => {
      const isPivot = index === pivot
      const isPartner = index === partner
      const isMember = members.includes(index)
      return <g key={index}>
        <circle cx={px(point[0])} cy={py(point[1])} r={isPivot ? 7 : isPartner ? 6 : 4.5}
          fill={isPivot ? '#dc2626' : isMember ? '#16a34a' : '#3b82f6'}
          stroke={isPartner ? '#f59e0b' : 'none'} strokeWidth={isPartner ? 3 : 0} />
        <text x={px(point[0]) + 6} y={py(point[1]) - 6} fontSize="10" fill="var(--text, #374151)">{index}</text>
      </g>
    })}
  </svg>
}

// The distance map for the current pivot. The highlighted entry is the distance of the current partner.
function DistanceGroups({ groups, distance }) {
  if (!groups?.length) return <p><small>The map is empty, so no earlier point is recorded for this pivot.</small></p>
  return <div aria-label="Distance groups" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '6px 0' }}>
    {groups.map(([d, count]) => <span key={d} style={{
      fontFamily: 'monospace', padding: '3px 8px', borderRadius: 6, border: '1px solid var(--border)',
      background: d === distance ? 'var(--primary)' : 'var(--surface)',
      color: d === distance ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: d === distance ? 700 : 400,
    }}>d={d}: {count}</span>)}
  </div>
}

function CodeLine({ activeLine }) {
  const text = code[activeLine - 1]
  if (!text) return null
  return <pre aria-label="Code line" style={{ fontFamily: 'monospace', background: 'var(--surface)', padding: '6px 8px', borderRadius: 6, margin: '6px 0', whiteSpace: 'pre-wrap' }}>
    <small>line {activeLine}</small>{'\n'}{text}
  </pre>
}

function Note({ children }) {
  return <p style={{ margin: '6px 0' }}>{children}</p>
}

// Draws one implementation scene from its frame. The frame is the only source of pivot, partner, distance and counts.
function ImplementationScene({ run, sceneId }) {
  const frame = pickFrame(run.frames ?? [], sceneId)
  if (!frame) {
    return <Note>With fewer than two points there is no partner for the pivot, so this step does not run for the current input.</Note>
  }
  const points = run.input
  const { i: pivot, j: partner, d: distance, groups, ans, activeLine } = frame
  // Earlier points (before the partner, skipping the pivot) that share the partner's distance.
  const members = pivot !== null && pivot !== undefined && distance !== null && distance !== undefined && partner !== null && partner !== undefined
    ? points.map((_, k) => k).filter(k => k < partner && k !== pivot && sq(points[pivot], points[k]) === distance)
    : []
  const groupCount = groups?.find(([d]) => d === distance)?.[1] ?? 0
  const added = sceneId === 'impl-count' ? 2 * groupCount : 0
  const before = ans - added
  return <>
    <CodeLine activeLine={activeLine} />
    <PointPlane points={points} pivot={pivot} partner={partner} distance={distance} members={members} />
    {pivot !== null && pivot !== undefined && <Note>Pivot <strong>{pivot}</strong> at ({points[pivot].join(', ')})</Note>}
    {partner !== null && partner !== undefined && distance !== null && distance !== undefined && (
      <Note>Partner {partner} at ({points[partner].join(', ')}): squared distance <output>{distance}</output></Note>
    )}
    <DistanceGroups groups={groups} distance={distance} />
    {sceneId === 'impl-count' && <Note>{groupCount} earlier point(s) share this distance, adding <output>{added}</output>. The total goes from {before} to <output>{ans}</output>.</Note>}
    {sceneId !== 'impl-count' && <Note>Running total: <output>{ans}</output></Note>}
    <p><small>{frame.why}</small></p>
  </>
}

export default function LearningScenes({ scene, run }) {
  if (!run) return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
  if (IMPLEMENTATION_FILTERS[scene.id]) return <ImplementationScene run={run} sceneId={scene.id} />
  return <p>{SCENE_TEXT[scene.id] ?? scene.title}</p>
}
