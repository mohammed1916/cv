// Guided-story scenes for Coin Path. Every beat is a real frame from buildTrace, so the pictures match the solver.
// Narration is written here from the frame fields; no problem-statement text is used.

const PHASE_BY_SCENE = {
  start: 'start',
  fill: 'fill',
  walk: 'walk',
  done: 'done',
}

const FILLED = 'color-mix(in srgb, var(--success) 30%, var(--surface2))'
const BLOCKED = 'color-mix(in srgb, var(--danger, #c0392b) 18%, var(--surface2))'
const ON_PATH = 'color-mix(in srgb, var(--accent, #b45309) 35%, var(--surface2))'

export function getLearningSteps({ scene, run }) {
  if (!run || !scene) return []
  const phase = PHASE_BY_SCENE[scene.id]
  if (!phase) return []
  return run.frames
    .filter(frame => frame.phase === phase)
    .map(frame => ({
      title: scene.title ?? scene.id,
      narration: frame.why ?? frame.message,
      frame,
    }))
}

function CostStrip({ coins, frame }) {
  return <div role="img" aria-label="Cheapest cost from each index" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {frame.cost.map((value, i) => {
      const blocked = coins[i] === -1
      const active = frame.index === i
      const onPath = frame.path.includes(i)
      return <div key={i} style={{
        minWidth: 52, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
        color: 'var(--text)', border: active ? '2px solid var(--accent, #b45309)' : '1px solid var(--border)',
        background: blocked ? BLOCKED : onPath ? ON_PATH : value === Infinity ? 'var(--surface)' : FILLED,
      }}>
        <div>{blocked ? 'blocked' : `coin ${coins[i]}`}</div>
        <strong>{value === Infinity ? '∞' : value}</strong>
        <small style={{ display: 'block', color: 'var(--text-muted)' }}>index {i + 1}</small>
      </div>
    })}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p>{scene?.title ?? 'This scene'} has no matching step for this input.</p>
  const { maxJump } = run.input
  const path = frame.path.map(i => i + 1)
  return <>
    <p>Coins: <code>[{run.coins.join(', ')}]</code>, maximum jump: <strong>{maxJump}</strong></p>
    <CostStrip coins={run.coins} frame={frame} />
    {frame.compare && <p role="status">
      {frame.compare.left.label} = {frame.compare.left.value}; {frame.compare.right.label} = {frame.compare.right.value}. {frame.compare.verdict}.
    </p>}
    <output aria-label="Path">{path.length ? `Path so far: ${path.join(' → ')}` : 'No path yet'}</output>
  </>
}
