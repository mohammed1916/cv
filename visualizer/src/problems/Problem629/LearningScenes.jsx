// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.

const CURRENT = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const ANSWER = 'color-mix(in srgb, var(--accent, #0891b2) 35%, var(--surface2))'

// One beat per trace frame: the start, one beat for each inserted element, and the final read-out.
export function getLearningSteps({ scene, run } = {}) {
  if (!run || !Array.isArray(run.frames)) return []
  const { n, k } = run.input
  return run.frames.map((frame, index) => {
    if (frame.phase === 'start') {
      return {
        title: 'Zero elements',
        narration: 'Begin with the empty arrangement. It has exactly one arrangement and no inversions, so only the zero-inversion cell is filled.',
        frame: { ...frame, index },
      }
    }
    if (frame.phase === 'row') {
      const size = frame.row
      return {
        title: `Add element ${size}`,
        narration: `Element ${size} is the largest value so far, so placing it at slot p creates p new inversions. To get j inversions, add the previous counts from j down to j minus ${size - 1}, using a running sum.`,
        frame: { ...frame, index },
      }
    }
    return {
      title: 'Read the answer',
      narration: `The cell for ${n} elements and ${k} inversions holds ${frame.result}. That many arrangements of 1 to ${n} have exactly ${k} inversions.`,
      frame: { ...frame, index },
    }
  })
}

// The table grows one row per element. The current row is shaded, the target column is outlined,
// and for an insertion row the sum that fills the target cell is written out.
export default function LearningScenes({ scene, beat, run }) {
  if (!run || !Array.isArray(run.table)) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[run.frames.length - 1]
  const k = run.input.k
  const table = frame.table ?? run.table
  const currentRow = frame.row
  const isAnswer = frame.phase === 'done'

  let explanation = null
  if (frame.phase === 'row' && currentRow >= 1) {
    const previous = table[currentRow - 1]
    const lo = Math.max(0, k - (currentRow - 1))
    const terms = []
    for (let j = lo; j <= k; j++) terms.push(previous[j])
    explanation = (
      <p>
        Cell ({currentRow}, {k}) = {terms.length > 0 ? terms.join(' + ') : '0'} = <strong>{table[currentRow][k]}</strong>
      </p>
    )
  }

  return (
    <>
      <div role="img" aria-label="Inversion count table" style={{ overflowX: 'auto' }}>
        <table style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
          <thead>
            <tr>
              <th style={{ padding: '2px 6px', color: 'var(--text-muted)' }}>n \ inv</th>
              {table[0].map((_, j) => (
                <th key={j} style={{ padding: '2px 6px', color: j === k ? 'var(--text)' : 'var(--text-muted)' }}>{j}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.map((row, i) => (
              <tr key={i}>
                <th style={{ padding: '2px 6px', color: 'var(--text-muted)' }}>{i}</th>
                {row.map((value, j) => {
                  const isTarget = i === currentRow && j === k
                  const shaded = i === currentRow
                  return (
                    <td key={j} style={{
                      padding: '4px 8px',
                      textAlign: 'center',
                      minWidth: 36,
                      border: isTarget ? '2px solid var(--text)' : '1px solid var(--border)',
                      background: isTarget && isAnswer ? ANSWER : shaded ? CURRENT : 'var(--surface)',
                      color: 'var(--text)',
                    }}>{value}</td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {explanation}
      <p role="status">{beat?.narration ?? frame.message}</p>
    </>
  )
}
