// Scenes for the guided story. Every beat is one frame of the solver's trace, so the pictures match the run.

// The trace phases that a scene can ask for by setting scene.phase. Without one, the scene shows every frame.
const PHASES = ['start', 'window', 'advance', 'done']

const TITLES = {
  start: 'Start at the heads',
  window: 'Measure the window',
  advance: 'Move the smallest pointer',
  done: 'Report the narrowest range',
}

// A short lesson added to each beat, so the reader sees why the step is allowed.
const LESSONS = {
  start: 'Every list must contribute one value, so the search begins with one pointer on each list.',
  window: 'A range that reaches from the smallest current value to the largest covers one value from every list, and its width is set by those two ends.',
  advance: 'Only the list holding the smallest value can raise the low end, so only that pointer moves.',
  done: 'The search ends when the smallest list has no value left to move to, so no later range can cover every list.',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const wanted = PHASES.includes(scene?.phase) ? scene.phase : null
  return run.frames
    .filter(frame => !wanted || frame.phase === wanted)
    .map(frame => ({
      title: TITLES[frame.phase] ?? scene?.title ?? 'Step',
      narration: `${frame.why} ${LESSONS[frame.phase] ?? ''}`.trim(),
      frame,
    }))
}

// All list values on one number line. Dots mark each list's pointer, the band marks the current window,
// and the outlined band marks the best range found so far.
function NumberLine({ lists, pointers, range, best }) {
  const all = lists.flat()
  const min = Math.min(...all), max = Math.max(...all)
  const span = Math.max(1, max - min)
  const W = 560
  const x = v => 20 + ((v - min) / span) * (W - 40)
  const lineY = 60
  const current = new Set(lists.map((list, i) => `${i}:${pointers[i]}`))
  return <svg role="img" aria-label="Values of all lists on one number line" viewBox={`0 0 ${W} 100`} width="100%" style={{ maxWidth: W, display: 'block' }}>
    {best && <rect x={x(best[0])} y={lineY - 16} width={Math.max(2, x(best[1]) - x(best[0]))} height={32} fill="var(--surface2)" stroke="var(--primary)" />}
    {range && <rect x={x(range[0])} y={lineY - 6} width={Math.max(2, x(range[1]) - x(range[0]))} height={12} fill="var(--primary)" opacity={0.5} />}
    <line x1={20} x2={W - 20} y1={lineY + 16} y2={lineY + 16} stroke="var(--text)" />
    {lists.map((list, i) => list.map((v, j) => {
      const isCurrent = current.has(`${i}:${j}`)
      return <circle key={`${i}-${j}`} cx={x(v)} cy={lineY + 16} r={isCurrent ? 6 : 3}
        fill={isCurrent ? 'var(--primary)' : 'var(--text)'} data-list={i} data-current={isCurrent ? 'yes' : 'no'} />
    }))}
    <text x={20} y={92} fill="var(--text)" fontSize={11}>{min}</text>
    <text x={W - 20} y={92} textAnchor="end" fill="var(--text)" fontSize={11}>{max}</text>
  </svg>
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? (run ? run.frames[0] : null)
  if (!run || !frame) return <p role="status">Enter valid input to begin.</p>
  const lists = run.input
  const { pointers, values, range, best } = frame
  const lowValue = values ? Math.min(...values) : null
  const smallestList = values ? values.indexOf(lowValue) : -1
  const showSmallest = frame.phase === 'window' || frame.phase === 'advance'

  return <>
    <table aria-label="List pointers">
      <thead><tr><th>List</th><th>Values</th><th>Current</th></tr></thead>
      <tbody>{lists.map((list, i) => <tr key={i} data-smallest={showSmallest && i === smallestList ? 'yes' : 'no'}>
        <td>{i}{showSmallest && i === smallestList ? ' (smallest)' : ''}</td>
        <td>{list.map((v, j) => <span key={j} style={{ marginRight: 6, fontWeight: j === pointers[i] ? 700 : 400, color: j === pointers[i] ? 'var(--primary)' : undefined }}>{v}</span>)}</td>
        <td>{values ? values[i] : ''}</td>
      </tr>)}</tbody>
    </table>
    <NumberLine lists={lists} pointers={pointers} range={range} best={best} />
    <output aria-label="Current range" style={{ display: 'block', color: 'var(--text)', marginTop: 8 }}>
      Window: {range ? `[${range[0]}, ${range[1]}]` : '—'} · best: {best ? `[${best[0]}, ${best[1]}]` : '—'}
    </output>
  </>
}
