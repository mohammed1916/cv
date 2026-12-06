// Guided-story scenes for Problem 670. Every beat is drawn from the real trace frames in algorithm.js.

const SCAN_IDS = ['scan', 'inspect']
const SWAP_IDS = ['swap', 'update']
const START_IDS = ['start', 'last-positions']
const DONE_IDS = ['done', 'result']

// Map a scene id to the trace phase it shows. Unknown scene ids show every frame in order.
function phaseFilter(sceneId) {
  if (START_IDS.includes(sceneId)) return frame => frame.phase === 'start'
  if (SCAN_IDS.includes(sceneId)) return frame => frame.phase === 'scan'
  if (SWAP_IDS.includes(sceneId)) return frame => frame.phase === 'swap'
  if (DONE_IDS.includes(sceneId)) return frame => frame.phase === 'done'
  return () => true
}

// One beat per matching trace frame. The frame is the trace object itself, so the picture and the text agree.
export function getLearningSteps({ scene, run }) {
  if (!scene) return []
  if (!run || !Array.isArray(run.frames)) return []
  const keep = phaseFilter(scene.id)
  const frames = run.frames.filter(keep)
  if (!frames.length) {
    return [{ title: scene.title, narration: 'This number needs no swap, so this scene has no step to show.', frame: null }]
  }
  return frames.map(frame => ({
    title: scene.title,
    narration: `${frame.message} ${frame.why}`,
    frame,
  }))
}

// Digit row: the scan position i is marked l, the swap partner j is marked r.
function DigitRow({ digits, i = null, j = null }) {
  return <div role="img" aria-label="Digits" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {digits.map((d, k) => {
      const role = k === i && k === j ? 'l = r' : k === i ? 'l' : k === j ? 'r' : ''
      const active = k === i || k === j
      return <div key={k} style={{ minWidth: 44, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box', color: 'var(--text)', border: active ? '2px solid var(--accent, #0891b2)' : '1px solid var(--border)', background: active ? 'color-mix(in srgb, var(--accent, #0891b2) 18%, var(--surface2))' : 'var(--surface)' }}>
        <div>{d}</div>
        <small style={{ display: 'block', height: 14, fontWeight: 700, color: 'var(--text-muted)' }}>{role}</small>
      </div>
    })}
  </div>
}

// Last index of each digit 0-9. A -1 means the digit does not occur.
function LastTable({ last, highlight = null }) {
  return <table aria-label="Last position of each digit" style={{ borderCollapse: 'collapse', fontFamily: 'monospace' }}>
    <thead><tr>{last.map((_, d) => <th key={d} style={{ padding: '2px 6px', color: d === highlight ? 'var(--accent, #0891b2)' : 'var(--text-muted)' }}>{d}</th>)}</tr></thead>
    <tbody><tr>{last.map((p, d) => <td key={d} style={{ padding: '2px 6px', textAlign: 'center', color: 'var(--text)', fontWeight: d === highlight ? 700 : 400 }}>{p}</td>)}</tr></tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const frame = beat?.frame
  if (!run) return <p role="status">Enter valid input to see this scene.</p>
  if (!frame) return <p role="status">{beat?.narration ?? 'Nothing to show for this step.'}</p>
  const showsCompare = frame.phase === 'scan' && frame.compare
  return <>
    <DigitRow digits={frame.digits} i={frame.i} j={frame.j} />
    <p>Current number: <code>{frame.digits.join('')}</code></p>
    {frame.phase === 'swap' && <p>Swapped positions {frame.i} and {frame.j}.</p>}
    {frame.phase !== 'done' && <LastTable last={frame.last} highlight={frame.j ?? null} />}
    {showsCompare && <p role="status">{frame.compare.left.label}: <strong>{frame.compare.left.value}</strong> {frame.compare.op} {frame.compare.right.label.toLowerCase()} <strong>{frame.compare.right.value}</strong>. {frame.compare.verdict}</p>}
    {frame.phase === 'done' && <p role="status">Largest number after at most one swap: <strong>{frame.result}</strong>.</p>}
  </>
}
