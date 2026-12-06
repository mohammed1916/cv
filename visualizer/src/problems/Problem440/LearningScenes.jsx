// Scenes for the guided story. Every picture is drawn from the same run frames the walkthrough uses.

const CELL = {
  base: { fontFamily: 'monospace', padding: '4px 10px', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-block', minWidth: 28, textAlign: 'center' },
  current: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  done: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.5, textDecoration: 'line-through' },
  answer: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
}

// Which trace phases a scene shows. Scene ids are matched by their meaning, so the story can use its own names.
function phasesFor(id) {
  if (/complete|answer|result|done/.test(id)) return ['complete']
  if (/descend|deeper/.test(id)) return ['descend']
  if (/skip|backtrack|next|sibling/.test(id)) return ['skip']
  if (/count|check|compare/.test(id)) return ['count']
  if (/init|start|setup/.test(id)) return ['init']
  return null
}

// One beat per trace frame of the matching phase. Scenes with no matching phase use their description.
export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const wanted = phasesFor(scene.id)
  if (!wanted) return []
  return run.frames
    .filter(frame => wanted.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: frame.why || frame.message, frame }))
}

// Prefix bar: the current prefix, with the rank still to pass beside it.
function PrefixBar({ frame, n, k }) {
  const answer = frame.phase === 'complete'
  return <div aria-label="Current prefix" style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
    <span>Prefix</span>
    <span style={{ ...CELL.base, ...(answer ? CELL.answer : CELL.current), fontSize: 18 }}>{frame.cur}</span>
    <span>Still to pass: {frame.remaining} (k - 1 for k = {k}, bound n = {n})</span>
  </div>
}

// Depth table for the subtree count: each depth is one range of numbers under the prefix.
function DepthRanges({ levels }) {
  if (!levels?.length) return <p><em>No subtree is counted in this step.</em></p>
  return <table aria-label="Ranges under the prefix" style={{ borderCollapse: 'collapse', fontSize: 12 }}>
    <thead><tr><th style={{ padding: '2px 8px' }}>Depth</th><th style={{ padding: '2px 8px' }}>From</th><th style={{ padding: '2px 8px' }}>To</th><th style={{ padding: '2px 8px' }}>Count</th></tr></thead>
    <tbody>{levels.map((level, depth) => <tr key={depth}>
      <td style={{ padding: '2px 8px' }}>+{depth}</td><td style={{ padding: '2px 8px' }}>{level.first}</td><td style={{ padding: '2px 8px' }}>{level.last}</td><td style={{ padding: '2px 8px' }}>{level.count}</td>
    </tr>)}</tbody>
  </table>
}

// The comparison that decides between skipping and descending.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="Comparison">
    <output>{left.label}: {left.value}</output> {op} <output>{right.label}: {right.value}</output>. {verdict}
  </p>
}

// Shows the walk so far: each prefix already passed is struck through, the current one is highlighted.
function Walk({ run, frame }) {
  const index = run.frames.indexOf(frame)
  const visited = []
  for (const f of run.frames.slice(0, index + 1)) {
    if (f.phase === 'skip') visited.push({ value: f.cur - 1, done: true })
    if (f.phase === 'descend') visited.push({ value: f.cur / 10, done: true })
  }
  return <div aria-label="Walk so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
    <span>Passed:</span>
    {visited.length === 0 ? <em>nothing yet</em> : visited.map((item, i) => <span key={i} style={{ ...CELL.base, ...CELL.done }}>{item.value}</span>)}
    <span>Now:</span><span style={{ ...CELL.base, ...(frame.phase === 'complete' ? CELL.answer : CELL.current) }}>{frame.cur}</span>
  </div>
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame
  if (!run) return null
  if (!frame) {
    // Scenes outside the walk (input, expected answer, edge cases) describe the run as a whole.
    return <>
      <p>{scene.description || scene.title}</p>
      <p>Input: n = {run.input.n}, k = {run.input.k}. Result: <output>{run.result}</output>.</p>
    </>
  }
  return <section aria-label={`${scene.title} step`}>
    <p>{frame.message}</p>
    <PrefixBar frame={frame} n={run.input.n} k={run.input.k} />
    <Walk run={run} frame={frame} />
    <DepthRanges levels={frame.levels} />
    <Compare frame={frame} />
  </section>
}
