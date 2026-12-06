// Scenes for the guided story. Pictures are drawn from the same trace the walkthrough uses.

const SETTLED = 'color-mix(in srgb, var(--success) 35%, var(--surface2))'
const CANDIDATE = 'color-mix(in srgb, var(--accent, #0891b2) 30%, var(--surface2))'

// One beat per trace frame. Each beat points at its frame, so the picture and the numbers come from the same run.
export function getLearningSteps({ scene, run } = {}) {
  void scene
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map((frame) => {
    const { phase, index, split, dp } = frame
    const best = dp[index]
    if (phase === 'start') {
      return {
        title: 'Empty screen',
        narration: 'With zero presses the screen is empty, so the first entry is 0. The table fills from left to right, one key press at a time.',
        frame,
      }
    }
    if (phase === 'press') {
      return {
        title: `Press A for key ${index}`,
        narration: `Typing A adds one letter to the best screen from the previous key, so the best length is now ${best}. This is the baseline that a copy must beat.`,
        frame,
      }
    }
    if (phase === 'paste') {
      const pastes = index - split - 1
      const { left, right } = frame.compare
      return {
        title: `Copy at key ${split}`,
        narration: `Selecting and copying the screen at key ${split}, then pasting ${pastes} times, gives ${left.value}. That beats the previous best of ${right.value}, so it becomes the best for key ${index}.`,
        frame,
      }
    }
    return {
      title: 'Answer',
      narration: `No presses remain. The most A's possible after ${run.input} presses is ${frame.result}, which is the last entry of the table.`,
      frame,
    }
  })
}

export default function FourKeysLearningScene({ beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame
  if (!run) return <p>Enter valid input to see this scene.</p>
  if (!frame) return <p>Choose a step to see the table.</p>
  const { dp, index, split, phase } = frame
  return <>
    <div role="img" aria-label="Best screen length after each press" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
      {dp.map((value, k) => {
        const active = phase !== 'start' && k === index
        const copied = split !== null && split !== undefined && k === split
        return <div key={k} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: active ? '2px solid var(--accent, #0891b2)' : '1px solid var(--border)', background: active ? CANDIDATE : copied ? SETTLED : 'var(--surface)' }}>
          <div>{value}</div>
          <small style={{ display: 'block', color: 'var(--text-muted)' }}>{k}</small>
        </div>
      })}
    </div>
    <p role="status">{phase === 'done' ? `Answer: ${frame.result}` : `Key ${index} of ${run.input}`}</p>
  </>
}
