// Guided-story scenes for Problem 493. Every picture is drawn from one frame of the same trace
// the walkthrough uses, so each scene matches the pseudocode line it names.

// One scene per code line that does visible work. The filter picks the frames that run that line.
const SCENE_FILTERS = {
  'start': frame => frame.activeLine === 2 || frame.activeLine === 12,
  'leaf': frame => frame.activeLine === 4,
  'split': frame => frame.activeLine === 5,
  'count-start': frame => frame.activeLine === 7,
  'count-advance': frame => frame.activeLine === 9 && frame.verdict === 'advance',
  'count-stop': frame => frame.activeLine === 9 && frame.verdict === 'stop',
  'count-add': frame => frame.activeLine === 10,
  'merge': frame => frame.activeLine === 11,
  'done': frame => frame.activeLine === 13,
}

const SCENE_TITLES = {
  'start': 'Start with the whole array',
  'leaf': 'A single value stops the recursion',
  'split': 'Split the range at its midpoint',
  'count-start': 'Both halves are sorted',
  'count-advance': 'Move the right pointer past a partner',
  'count-stop': 'The right pointer stops',
  'count-add': 'Add the crossing pairs',
  'merge': 'Merge the halves',
  'done': 'Return the count',
}

export const learningScenes = Object.keys(SCENE_FILTERS).map(id => ({ id, title: SCENE_TITLES[id] }))

export function getLearningSteps({ scene, run }) {
  if (!run?.frames) return []
  const filter = SCENE_FILTERS[scene?.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({ title: scene.title ?? SCENE_TITLES[scene.id], narration: frame.why, frame }))
}

const TILE = {
  base: { position: 'relative', minWidth: 46, padding: '14px 6px 6px', borderRadius: 6, border: '1px solid var(--border)', textAlign: 'center', fontFamily: 'monospace', background: 'var(--surface)', color: 'var(--text)' },
  range: { background: 'color-mix(in srgb, var(--primary) 12%, var(--surface))' },
  outside: { opacity: 0.45 },
  left: { border: '3px solid #0284c7', background: '#dbeafe', color: '#0f172a' },
  right: { border: '2px solid #06b6d4', background: '#cffafe', color: '#0f172a' },
  merged: { background: '#dcfce7', color: '#0f172a' },
}

const LABEL = { position: 'absolute', top: 2, left: 4, fontSize: 9, color: 'var(--text-muted)' }

// Array tiles: the active range is shaded, the midpoint has a divider, and i and j are marked.
function ArrayTiles({ frame }) {
  const { arr, lo, hi, mid, i, j, phase } = frame
  const hasRange = lo !== null && hi !== null
  const rightActive = j !== null && j !== undefined && hi !== null && j < hi && phase === 'count'
  return <div aria-label="Array" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', margin: '8px 0' }}>
    {arr.map((value, index) => {
      const inside = hasRange && index >= lo && index < hi
      const isLeft = i === index && i !== null
      const isRight = rightActive && j === index
      const sorted = phase === 'merge' && inside
      const style = {
        ...TILE.base,
        ...(inside ? TILE.range : {}),
        ...(hasRange && !inside ? TILE.outside : {}),
        ...(sorted ? TILE.merged : {}),
        ...(isLeft ? TILE.left : {}),
        ...(isRight ? TILE.right : {}),
        ...(mid !== null && mid !== undefined && index === mid ? { borderLeft: '3px solid #8b5cf6' } : {}),
      }
      const marker = isLeft ? 'i' : isRight ? 'j' : ''
      return <div key={index} aria-label={`index ${index} value ${value}`} style={style}>
        <span style={LABEL}>{index}</span>
        <strong>{value}</strong>
        <small style={{ display: 'block', minHeight: 12, fontWeight: 700 }}>{marker}</small>
      </div>
    })}
  </div>
}

// The comparison behind a count step: nums[i] against 2 × nums[j].
function Comparison({ compare }) {
  if (!compare) return null
  const ok = compare.op === '>'
  return <div aria-label="Comparison" style={{
    display: 'flex', flexWrap: 'wrap', gap: 10, padding: 8, borderRadius: 6, fontSize: 12, color: '#0f172a',
    border: `1px solid ${ok ? '#22c55e' : '#ef4444'}`, background: ok ? '#dcfce7' : '#fee2e2',
  }}>
    <span>{compare.left.label} = {compare.left.value}</span>
    <span>{compare.right.label} = {compare.right.value}</span>
    <span>{compare.op} : {compare.verdict}</span>
  </div>
}

function CountBox({ frame }) {
  return <div aria-label="Pair count" style={{ display: 'flex', alignItems: 'baseline', gap: 10, padding: 10, borderRadius: 6, background: '#fef3c7', border: '1px solid #f59e0b', fontSize: 12, color: '#92400e' }}>
    <span>Reverse pairs so far</span>
    <strong style={{ fontFamily: 'monospace', fontSize: 18 }}>{frame.count}</strong>
    {frame.added ? <em style={{ fontStyle: 'normal', fontWeight: 700, color: '#166534' }}>+{frame.added} for nums[{frame.i}]</em> : null}
  </div>
}

export default function LearningScenes({ scene, run, step }) {
  const steps = getLearningSteps({ scene, run })
  const frame = (step ?? steps[0])?.frame
  if (!frame) return <p>{scene?.title}</p>
  const rangeText = frame.lo !== null && frame.hi !== null
    ? `range [${frame.lo}, ${frame.hi})${frame.mid !== null && frame.mid !== undefined ? `, split at ${frame.mid}` : ''}`
    : 'whole array'
  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <p style={{ margin: 0, fontSize: 12, color: 'var(--text-muted)' }}>Active {rangeText}</p>
    <ArrayTiles frame={frame} />
    <Comparison compare={frame.compare} />
    {frame.phase === 'count' && frame.i !== null && frame.compare === null && frame.added === 0
      ? <p style={{ margin: 0, fontSize: 12 }}>Right pointer at {frame.j}; no partners for nums[{frame.i}] yet.</p>
      : null}
    <CountBox frame={frame} />
  </div>
}
