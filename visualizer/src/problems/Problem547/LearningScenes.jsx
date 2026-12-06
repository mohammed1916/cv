// Guided-story scenes for Number of Provinces. Every picture is drawn from a real trace frame in algorithm.js.
const PHASES_BY_SCENE = {
  setup: ['init'],
  scan: ['scan', 'skip'],
  find: ['find'],
  merge: ['union', 'same'],
  result: ['done'],
}

const NARRATION = {
  setup: 'Start with every city as its own group. Each group has a root that points to itself.',
  scan: 'Walk the upper triangle of the matrix. A 1 means a direct link, so only those pairs can change anything.',
  find: 'Before merging, find each city\'s root. Shortening the path on the way means later lookups are quicker.',
  merge: 'When the two roots differ, attach one under the other. When they already match, the pair adds nothing new.',
  result: 'Count the roots that still point to themselves. Each one is a separate province.',
}

export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return []
  const phases = PHASES_BY_SCENE[scene?.id]
  const text = NARRATION[scene?.id]
  if (!phases || !text) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: `${text} ${frame.message}`, frame }))
}

function ParentTiles({ frame }) {
  return (
    <div role="img" aria-label="Parent of each city" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
      {frame.parent.map((parent, city) => {
        const root = parent === city
        const involved = frame.pair?.includes(city)
        return (
          <div key={city} style={{
            minWidth: 56, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
            border: involved ? '2px solid #0ea5e9' : '1px solid var(--border)',
            background: root ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'var(--surface)',
            color: 'var(--text)',
          }}>
            {city} → {root ? 'ROOT' : parent}
          </div>
        )
      })}
    </div>
  )
}

function MatrixGrid({ frame }) {
  const n = frame.matrix.length
  const [a, b] = frame.pair ?? []
  return (
    <div role="img" aria-label="Adjacency matrix" style={{ display: 'grid', gap: 3, gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))`, maxWidth: 360 }}>
      {frame.matrix.flatMap((row, i) => row.map((value, j) => {
        const hit = a !== undefined && ((i === a && j === b) || (i === b && j === a))
        return (
          <div key={`${i}-${j}`} style={{
            padding: '4px 0', textAlign: 'center', fontFamily: 'monospace', fontSize: 12, boxSizing: 'border-box',
            border: '1px solid var(--border)', color: hit ? '#fff' : 'var(--text)',
            background: hit ? '#ef4444' : value === 1 ? 'color-mix(in srgb, var(--success) 35%, var(--surface2))' : 'var(--surface)',
          }}>{value}</div>
        )
      }))}
    </div>
  )
}

export default function LearningScenes({ beat, run }) {
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'This step does not run for the current input.'}</p>
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minWidth: 0 }}>
      <p role="status" style={{ margin: 0, fontWeight: 600 }}>{frame.message}</p>
      <ParentTiles frame={frame} />
      <MatrixGrid frame={frame} />
      <p style={{ margin: 0 }}>Provinces so far: <strong>{frame.provinces}</strong>{frame.phase === 'done' ? <> (result {run.result})</> : null}</p>
    </div>
  )
}
