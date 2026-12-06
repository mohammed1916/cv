// Guided story scenes for Problem 554. Every beat is one real trace frame from buildTrace, so the
// picture always matches the code line and the seam table that the frame records.

const PHASE_TITLES = {
  iterate: 'Walk a row',
  edge_count: 'Count a seam',
  find_max: 'Best seam',
  result: 'Result',
}

function titleFor(frame, index) {
  if (index === 0) return 'Empty seam table'
  if (frame.phase === 'iterate' && frame.rowIndex >= 0 && frame.position === 0) return `Start row ${frame.rowIndex + 1}`
  if (frame.phase === 'iterate') return `Row ${frame.rowIndex + 1} ends at the wall edge`
  if (frame.phase === 'edge_count') return `Seam at ${frame.position}`
  return PHASE_TITLES[frame.phase] ?? 'Step'
}

// One beat per trace frame, in trace order. Narration comes from the frame's own explanation.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map((frame, index) => ({
    title: titleFor(frame, index),
    narration: [frame.why, frame.message].filter(Boolean).join(' '),
    frame,
  }))
}

// Seams a row has recorded so far. Rows above the current row are complete; the current row
// shows only the seams up to the position the frame has reached.
function recordedSeams(row, rowIndex, frame) {
  const current = frame.rowIndex ?? -1
  const counted = frame.phase === 'edge_count' || frame.phase === 'find_max' || frame.phase === 'result'
  const limit = rowIndex < current ? Infinity : rowIndex === current && counted ? frame.position : -1
  const seams = []
  let position = 0
  for (let i = 0; i < row.length - 1; i++) {
    position += row[i]
    if (position <= limit) seams.push(position)
  }
  return seams
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run || !frame) return <p role="status">Enter valid input to see this scene.</p>
  const wall = run.input
  const total = frame.width
  const best = new Set(frame.bestPositions ?? [])
  const counts = Object.entries(frame.edgeCount ?? {}).sort((a, b) => Number(a[0]) - Number(b[0]))
  const showCut = frame.phase === 'edge_count' || frame.phase === 'iterate' && frame.position === 0 && frame.rowIndex >= 0

  return <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
    <section aria-label="Brick wall">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Wall ({wall.length} rows, width {total})</h4>
      <div role="img" aria-label={`Wall of ${wall.length} rows with ${counts.length} seams recorded`} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        {wall.map((row, rowIndex) => {
          const isCurrent = rowIndex === frame.rowIndex
          const seams = recordedSeams(row, rowIndex, frame)
          let start = 0
          return <div key={rowIndex} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ width: 56, fontSize: 12, flex: 'none', color: 'var(--text-muted)', fontWeight: isCurrent ? 700 : 400 }}>row {rowIndex + 1}</span>
            <div style={{ position: 'relative', display: 'flex', flex: 1, gap: 2, height: 30 }}>
              {row.map((width, index) => {
                start += width
                return <span key={index} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: 18, flexGrow: width, flexBasis: 0, borderRadius: 3, background: '#fde68a', border: '1px solid #f59e0b', fontSize: 12, fontFamily: 'monospace', color: '#78350f' }}>{width}</span>
              })}
              {seams.map(seam => <span key={seam} style={{ position: 'absolute', top: -3, bottom: -3, left: `${(seam / total) * 100}%`, width: best.has(seam) && frame.phase !== 'iterate' ? 3 : 2, background: best.has(seam) && frame.phase !== 'iterate' ? '#22c55e' : '#0ea5e9', transform: 'translateX(-1px)' }} />)}
              {isCurrent && showCut && <span aria-label="current position" style={{ position: 'absolute', top: -6, bottom: -6, left: `${(frame.position / total) * 100}%`, borderLeft: '2px dashed #dc2626', transform: 'translateX(-1px)' }} />}
            </div>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Seam counts">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Seam counts (position: rows)</h4>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, fontFamily: 'monospace', fontSize: 12 }}>
        {counts.length === 0 ? <span style={{ color: 'var(--text-muted)' }}>no seams yet</span>
          : counts.map(([position, count]) => <span key={position} style={{ padding: '3px 6px', borderRadius: 4, border: Number(position) === frame.changed ? '2px solid #0ea5e9' : '1px solid var(--border)', background: best.has(Number(position)) && frame.phase !== 'iterate' ? '#dcfce7' : 'transparent', fontWeight: best.has(Number(position)) && frame.phase !== 'iterate' ? 700 : 400, color: 'var(--text)' }}>{position}: {count}</span>)}
      </div>
    </section>
    {frame.result !== undefined && <section aria-label="Result">
      <h4 style={{ margin: '0 0 6px', fontSize: 12 }}>Fewest bricks cut</h4>
      <strong style={{ fontSize: 20, fontFamily: 'monospace' }}>{frame.result}</strong>
    </section>}
  </div>
}
