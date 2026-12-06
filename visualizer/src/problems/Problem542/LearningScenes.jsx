// Guided-story scenes for Problem 542. Every beat is one frame from the real trace in algorithm.js,
// so the picture always matches the code line the narration names. This file holds no statement text.
const SCENE_TITLES = {
  init: 'Start with unknown distances',
  init_queue: 'Seed every zero',
  processing: 'Take the front cell',
  update: 'Reach a neighbour',
  done: 'Every distance is final',
}

const PHASE_NOTE = {
  init: 'Every cell starts at infinity, so no distance is known yet. The queue is empty.',
  init_queue: 'A zero is its own nearest zero, so its distance is 0. Putting all zeros in the queue before the loop starts is what makes this one shared search.',
  processing: 'Cells leave the queue in the order they were added. Because the waves grow one step at a time, the first time a cell is dequeued its distance cannot be beaten.',
  update: 'The new value is the dequeued cell plus one. It is written only when it beats the stored value, so a cell is never made worse.',
  done: 'The queue is empty, so no cell can be improved any further.',
}

// Scene ids are the trace phases. Each scene lists the frames of its phase, in trace order.
export function getLearningSteps({ scene, run } = {}) {
  if (!scene) return []
  const title = SCENE_TITLES[scene.id] ?? scene.title ?? ''
  if (!run || !Array.isArray(run.frames)) {
    return [{ title, narration: 'Enter a valid matrix to see this scene.', frame: null }]
  }
  const frames = run.frames.filter(frame => frame.phase === scene.id)
  if (frames.length === 0) {
    return [{ title, narration: 'This input has no frame for this step, so there is nothing to show.', frame: null }]
  }
  return frames.map((frame, index) => ({
    title: frames.length > 1 ? `${title} (${index + 1} of ${frames.length})` : title,
    narration: `${frame.message} ${PHASE_NOTE[scene.id] ?? ''}`.trim(),
    frame,
  }))
}

// Draws the distance grid from one trace frame. Props: { scene, beat, run }.
export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!frame || !run) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const mat = run.input
  const cols = mat[0].length
  const queued = new Set(frame.queue.map(([r, c]) => `${r},${c}`))
  const isAt = (cell, r, c) => cell !== null && cell[0] === r && cell[1] === c
  const stateOf = (r, c) => {
    if (isAt(frame.currentCell, r, c)) return 'current'
    if (isAt(frame.neighbour, r, c)) return 'updated'
    if (queued.has(`${r},${c}`)) return 'queued'
    if (mat[r][c] === 0) return 'source'
    if (frame.dist[r][c] === Infinity) return 'unknown'
    return 'known'
  }
  const colours = {
    source: '#dcfce7', current: '#fef3c7', updated: '#ede9fe', queued: '#dbeafe', known: 'var(--surface)', unknown: 'var(--surface2, #f1f5f9)',
  }
  const labels = { source: 'Zero', current: 'Dequeued now', updated: 'Just improved', queued: 'In queue', known: 'Distance set', unknown: 'Still infinity' }

  return <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div role="img" aria-label="Distance grid" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`, gap: 4 }}>
      {frame.dist.map((row, r) => row.map((dist, c) => {
        const state = stateOf(r, c)
        const text = dist === Infinity ? '∞' : dist
        return <div key={`${r}-${c}`} aria-label={`row ${r} column ${c}: ${labels[state]}, distance ${dist === Infinity ? 'infinity' : dist}`}
          style={{ minHeight: 44, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--border)', borderRadius: 6, background: colours[state], color: '#0f172a', fontSize: 12, opacity: state === 'unknown' ? 0.6 : 1 }}>
          <span style={{ fontSize: 9 }}>{r},{c}</span>
          <strong style={{ fontFamily: 'monospace', fontSize: 15 }}>{text}</strong>
        </div>
      }))}
    </div>
    <p style={{ margin: 0, fontSize: 12 }}>Queue ({frame.queue.length} waiting, {frame.processed} processed): {frame.queue.length === 0 ? 'empty' : frame.queue.map(([r, c]) => `(${r}, ${c})`).join(' ')}</p>
    <p style={{ margin: 0, fontSize: 12 }}>{frame.why}</p>
  </div>
}
