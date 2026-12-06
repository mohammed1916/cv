// Scenes for the guided story. Every beat is one real frame from buildTrace in algorithm.js.
const ACTIVE = 'color-mix(in srgb, var(--primary) 30%, var(--surface2))'
const PAIR = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'

// Counts per distinct value, taken from the input so every scene can show them, even the first frame.
function tallyFor(run) {
  const tally = new Map()
  for (const n of run.input) tally.set(n, (tally.get(n) || 0) + 1)
  return tally
}

// Sorted distinct values as cells with their counts. The active value and its neighbour are highlighted.
function ValueStrip({ values, tally, activeValue = null, pairValue = null }) {
  return <div role="img" aria-label="Distinct values in sorted order with their counts" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {values.map(value => {
      const isPair = pairValue !== null && (value === pairValue || value === pairValue + 1)
      const isActive = activeValue === value
      return <div key={value} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: '1px solid var(--border)', background: isPair ? PAIR : isActive ? ACTIVE : 'var(--surface)' }}>
        <div>{value}</div>
        <small style={{ display: 'block', fontWeight: 700, color: 'var(--text-muted)' }}>x{tally.get(value)}</small>
      </div>
    })}
  </div>
}

export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map(frame => {
    const title = frame.phase === 'start' ? 'Count the values'
      : frame.phase === 'pair' ? 'Pair with the next value up'
      : frame.phase === 'scan' ? 'No partner above'
      : 'Longest result'
    const narration = frame.phase === 'start'
      ? `Tally how often each number appears. ${frame.message}`
      : frame.phase === 'pair'
        ? `Only a value and the value one above it can form a harmonious subsequence. ${frame.message}`
        : frame.phase === 'scan'
          ? `Equal values alone cannot count, so this value needs its upward neighbour. ${frame.message}`
          : frame.message
    return { title, narration, frame }
  })
}

export default function LearningScenes({ scene, beat, run }) {
  if (!run || !Array.isArray(run.frames)) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  const tally = tallyFor(run)
  const values = [...tally.keys()].sort((a, b) => a - b)
  const activeValue = frame.phase === 'scan' || frame.phase === 'pair' ? values[frame.index] ?? null : null
  const pairValue = frame.phase === 'pair' ? frame.pair[0] : null
  return <>
    <ValueStrip values={values} tally={tally} activeValue={activeValue} pairValue={pairValue} />
    {frame.phase === 'pair' && <p>Pair total: <strong>{frame.total}</strong></p>}
    <p>Best so far: <strong>{frame.best}</strong></p>
    {frame.phase === 'done' && <p role="status">Result: <strong>{run.result}</strong></p>}
    <p role="status">{beat?.narration ?? frame.message}</p>
  </>
}
