// Scenes for the guided story. Every picture is drawn from the same trace frames the walkthrough uses.

const RADIANT = 'color-mix(in srgb, var(--success, #16a34a) 30%, var(--surface2))'
const DIRE = 'color-mix(in srgb, var(--danger, #c0392b) 22%, var(--surface2))'

// Narration added to each frame's own explanation. Keyed by trace phase so every beat is tied to real frames.
const PHASE_TEXT = {
  start: 'Split the seats into two queues, one per party, in seat order. Only the front of each queue can act next.',
  round: 'Compare the two front seats. The earlier seat acts first and removes one senator from the other party. The survivor rejoins the back of its queue with a later turn.',
  done: 'One queue is empty, so the other party is the winner. The loop stops there.',
}

// One seat rendered as a chip. The acting seat is highlighted; the banned seat is struck through.
function SeatChip({ seat, party, acting, banned }) {
  return <div style={{
    minWidth: 40, padding: '4px 8px', fontFamily: 'monospace', textAlign: 'center', boxSizing: 'border-box',
    color: 'var(--text)', border: acting ? '2px solid var(--text)' : '1px solid var(--border)',
    background: party === 'R' ? RADIANT : DIRE, opacity: banned ? 0.45 : 1,
    textDecoration: banned ? 'line-through' : 'none',
  }}>
    <div>{seat}</div>
    <small style={{ display: 'block', fontWeight: 700, color: 'var(--text-muted)' }}>{party}</small>
  </div>
}

// Both queues side by side. The front of each queue is the next senator to act.
function Queues({ frame }) {
  const { radiant, dire, banned, acting } = frame
  const seatProps = (seat, party) => ({ acting: acting === seat, banned: banned === seat })
  return <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
    <div role="img" aria-label="Radiant queue" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <strong>Radiant:</strong>
      {radiant.length === 0 && <em>empty</em>}
      {radiant.map((seat, i) => <SeatChip key={`r${i}`} seat={seat} party="R" {...seatProps(seat, 'R')} />)}
    </div>
    <div role="img" aria-label="Dire queue" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
      <strong>Dire:</strong>
      {dire.length === 0 && <em>empty</em>}
      {dire.map((seat, i) => <SeatChip key={`d${i}`} seat={seat} party="D" {...seatProps(seat, 'D')} />)}
    </div>
  </div>
}

// Turn-order helper for one scene: the frames whose phase matches the scene's beat.
export function getLearningSteps({ scene, run }) {
  if (!run || !Array.isArray(run.frames)) return []
  return run.frames.map(frame => {
    const base = PHASE_TEXT[frame.phase] ?? ''
    return { title: scene.title, narration: `${base} ${frame.why}`.trim(), frame }
  })
}

export default function LearningScenes({ scene, beat, run: sceneRun }) {
  const run = beat?.run ?? sceneRun
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!run || !frame) return <p>No valid input.</p>
  return <>
    <p>{PHASE_TEXT[frame.phase]}</p>
    <Queues frame={frame} />
    <p>{frame.message}</p>
    {frame.compare && <p>
      Compare seat <strong>{frame.compare.left.value}</strong> ({frame.compare.left.label}) with seat <strong>{frame.compare.right.value}</strong> ({frame.compare.right.label}). {frame.compare.verdict}
    </p>}
    {frame.result && <p role="status">Winner: {frame.result}</p>}
  </>
}
