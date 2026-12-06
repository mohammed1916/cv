// Guided-story scenes for 2 Keys Keyboard. Every beat is drawn from a frame of the real trace in algorithm.js.

const FACTOR_FRAME_PHASES = new Set(['factor'])

// Maps a story scene to the trace frames it should show. The scene ids come from the story guide
// (start, inspect, update, done); the frame phases come from buildTrace.
function framesForScene(scene, run) {
  const id = scene?.id
  if (id === 'start') return run.frames.filter(f => f.phase === 'start')
  if (id === 'done') return run.frames.filter(f => f.phase === 'done')
  if (id === 'inspect' || id === 'update') return run.frames.filter(f => FACTOR_FRAME_PHASES.has(f.phase))
  return []
}

// Story beats for one scene. Each beat carries the trace frame it was built from.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return framesForScene(scene, run).map(frame => ({
    title: scene.title ?? scene.id,
    narration: `${frame.message} ${frame.why ?? ''}`.trim(),
    frame,
  }))
}

// Draws the length as cells. Each cell is one A on the screen; the groups show the factor found so far.
// The first cell of each group of size groupSize is shaded.
function ScreenCells({ total, groupSize }) {
  const cells = Array.from({ length: Math.min(total, 400) }, (_, i) => i)
  return <div role="img" aria-label={`Screen with ${total} letters`} style={{ display: 'flex', flexWrap: 'wrap', gap: 3, maxWidth: 520 }}>
    {cells.map(i => <span key={i} style={{ width: 14, height: 14, boxSizing: 'border-box', border: '1px solid var(--border)', background: i % groupSize === 0 ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'var(--surface)' }} />)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const total = run.input
  return <>
    <p>Screen target: <strong>{total}</strong> A's. Operations so far: <strong>{frame.steps}</strong>.</p>
    {frame.phase === 'factor' && <>
      <p>Factor taken: <code>{frame.factor}</code> (one copy and {frame.factor - 1} pastes). Groups left to finish: <strong>{frame.rest}</strong>.</p>
      <ScreenCells total={total} groupSize={frame.factor} />
    </>}
    {frame.phase === 'start' && <p>One A on the screen and no operations yet.</p>}
    {frame.phase === 'done' && <p role="status">Minimum operations: <strong>{frame.result}</strong>.</p>}
    <p role="status">{beat.narration}</p>
  </>
}
