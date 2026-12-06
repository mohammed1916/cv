// Guided-story scenes for Problem 668. Every beat is built from a real frame of buildTrace in algorithm.js.
const CELL = { border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'right', fontFamily: 'monospace', color: 'var(--text)' }

// One beat per trace frame: the opening range, each probe of the binary search, and the final answer.
export function getLearningSteps({ scene, run }) {
  const frames = run?.frames ?? []
  if (!frames.length) return []
  const k = run.input.k
  return frames.map(frame => {
    if (frame.phase === 'start') {
      return {
        title: 'Start with every candidate value',
        narration: `The smallest product is 1 and the largest is ${frame.hi}. The answer is somewhere in that range, so the search keeps lo and hi around it.`,
        frame,
      }
    }
    if (frame.phase === 'count') {
      const verdict = frame.enough
        ? `That is at least ${k}, so the answer is at most ${frame.mid}. hi moves down to ${frame.mid}.`
        : `That is fewer than ${k}, so the answer is above ${frame.mid}. lo moves up to ${frame.mid + 1}.`
      return {
        title: `Probe ${frame.mid}`,
        narration: `Count how many products are at most ${frame.mid}. Each row i contributes min(n, floor(${frame.mid} / i)), and the rows total ${frame.count}. ${verdict}`,
        frame,
      }
    }
    return {
      title: 'Range closed',
      narration: `lo and hi now both equal ${frame.result}. That value is the ${k}-th smallest product in the table.`,
      frame,
    }
  })
}

// Shows the row counts for the probe in this beat, or the closing range when there is no probe.
export default function KthMultiplicationScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  if (!run) return <p>Enter valid input to see this scene.</p>
  const frame = beat?.frame ?? run.frames[0]
  if (frame.phase === 'count') {
    const { m, n } = run.input
    const rows = Array.from({ length: Math.min(m, 12) }, (_, r) => r + 1)
    return <>
      <p role="status">Range [{frame.lo}, {frame.hi}] · probe {frame.mid} · {frame.count} products ≤ {frame.mid}</p>
      <table aria-label="Products at most the probe, per row" style={{ borderCollapse: 'collapse', marginTop: 8 }}>
        <thead><tr><th style={CELL}>row i</th><th style={CELL}>min(n, probe ÷ i)</th></tr></thead>
        <tbody>{rows.map(i => <tr key={i}><td style={CELL}>{i}</td><td style={CELL}>{Math.min(n, Math.floor(frame.mid / i))}</td></tr>)}</tbody>
      </table>
      {m > 12 && <p>First 12 of {m} rows shown; the rest follow the same rule.</p>}
    </>
  }
  if (frame.phase === 'done') {
    return <p role="status">The answer is {frame.result}.</p>
  }
  return <p role="status">Range [{frame.lo}, {frame.hi}]. The first probe is the midpoint of this range.</p>
}
