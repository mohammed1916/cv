// Learning scenes for Continuous Subarray Sum. Every beat is built from a frame of the real trace
// returned by buildTrace, so the picture always matches the run the walkthrough uses.

// Independently authored narration for each trace phase. Each text describes what the code does
// at that step; the frame's own message supplies the numbers.
const PHASE_NARRATION = {
  init: 'Before reading any number, store remainder 0 at index -1. That stands for the empty prefix, so a subarray that begins at index 0 can still be matched.',
  scan: 'Move to the next number and add it to the running total. The total is the sum of everything read so far.',
  remainder: 'Reduce the total modulo k. Two totals with the same remainder differ by a multiple of k, so the numbers between them sum to a multiple of k. When k is 0 the raw total is used instead.',
  check: 'This remainder has been seen before. The earlier index is the start of a candidate subarray, so measure its length before accepting it.',
  short: 'The match is too close: the subarray would hold only one number. Such a subarray does not count, so the earlier index is kept for later matches.',
  record: 'This remainder is new, so store the current index. Only the first index is kept, because an earlier start gives a longer subarray for any later match.',
  found: 'The gap is at least 2, so the subarray between the two indices has a sum divisible by k. The answer is true and the scan stops.',
  none: 'Every number has been read and no remainder repeated with a gap of at least 2. No valid subarray exists, so the answer is false.',
}

// Returns one beat per frame of the run. A scene may limit beats with scene.phases; otherwise all
// frames are used. Returns [] when there is no run or no frame to show.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames) || run.frames.length === 0) return []
  const allowed = Array.isArray(scene?.phases) ? new Set(scene.phases) : null
  return run.frames
    .filter(frame => !allowed || allowed.has(frame.phase))
    .map(frame => ({
      title: scene?.title ?? 'Continuous Subarray Sum',
      narration: `${PHASE_NARRATION[frame.phase] ?? ''} ${frame.message}`.trim(),
      frame,
    }))
}

const cellStyle = {
  minWidth: 40,
  padding: '6px 8px',
  borderRadius: 6,
  border: '1px solid var(--border)',
  textAlign: 'center',
  fontFamily: 'monospace',
  boxSizing: 'border-box',
}

// Scene: the numbers as cells, with the current index, the earlier index of a repeated remainder,
// and the subarray that a found result covers.
export default function ContinuousSubarraySumLearningScene({ run, frame }) {
  const current = frame ?? run?.frames?.[run.frames.length - 1]
  if (!run || !current) return null
  const { nums, k } = run.input
  const from = current.phase === 'found' ? current.first + 1 : null
  const to = current.phase === 'found' ? current.i : null
  return <div aria-label="Continuous subarray sum learning scene" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
      {nums.map((value, index) => {
        const inWindow = from !== null && index >= from && index <= to
        const isCurrent = index === current.i
        const style = {
          ...cellStyle,
          background: isCurrent ? 'var(--primary)' : inWindow ? '#d1fae5' : 'var(--surface)',
          color: isCurrent ? 'var(--on-primary, #fff)' : '#0f172a',
          fontWeight: isCurrent ? 700 : 400,
        }
        return <div key={index} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
          <span style={style}>{value}</span>
          <small>{index}</small>
        </div>
      })}
    </div>
    <p role="status" style={{ margin: 0, fontSize: 13 }}>
      Running total {current.total}{current.key !== null && current.key !== undefined ? `, key ${current.key} (k = ${k})` : ''}
    </p>
    <table style={{ borderCollapse: 'collapse', fontSize: 12 }}>
      <thead><tr><th style={{ padding: '2px 8px' }}>remainder</th><th style={{ padding: '2px 8px' }}>first index</th></tr></thead>
      <tbody>
        {current.seen.map(([key, index]) => <tr key={String(key)} style={String(key) === String(current.key) ? { fontWeight: 700 } : undefined}>
          <td style={{ padding: '2px 8px', textAlign: 'center' }}>{String(key)}</td>
          <td style={{ padding: '2px 8px', textAlign: 'center' }}>{index}</td>
        </tr>)}
      </tbody>
    </table>
  </div>
}
