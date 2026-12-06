// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Each scene shows one kind of trace frame, so the picture matches the line of code it narrates.

// Scene id -> trace phases it covers (see the phases in algorithm.js).
const PHASES_FOR_SCENE = {
  'input-output': ['start'],
  'xor-bits': ['xor'],
  'init-count': ['init'],
  'loop-check': ['check'],
  'read-lowest': ['read'],
  'count-bit': ['count'],
  'shift-right': ['shift'],
  'done': ['done'],
}

const CURRENT_POSITION_PHASES = ['read', 'count', 'shift']

const bitLength = value => (value > 0 ? Math.floor(Math.log2(value)) + 1 : 0)
const bitAt = (value, position) => Math.floor(value / 2 ** position) % 2

// One narration beat per matching frame. The narration is the frame's own explanation, so it follows the run.
export function getLearningSteps({ scene, run }) {
  const phases = PHASES_FOR_SCENE[scene?.id]
  if (!run || !phases) return []
  return run.frames
    .filter(frame => phases.includes(frame.phase))
    .map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

const cell = (bit, extra = {}) => ({
  display: 'inline-block', minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '3px 0',
  border: '1px solid var(--border)', borderRadius: 6,
  background: 'var(--surface)', color: 'var(--text)',
  ...extra,
})
const HOT = { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 }
const SOFT = { background: 'var(--surface-strong, var(--surface))', fontWeight: 700 }

// Bits of one number, most significant on the left. `marks(position)` returns extra styles for a column.
function BitRow({ label, value, positions, marks, text }) {
  return <div role="row" aria-label={`${label} bits`} style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '4px 0' }}>
    <span style={{ minWidth: 92, fontFamily: 'monospace' }}>{label}</span>
    {positions.map(position => {
      const bit = value === null ? '-' : bitAt(value, position)
      return <span key={position} role="cell" aria-label={`bit ${position} of ${label} is ${bit}`} style={cell(bit, value === null ? { opacity: 0.4 } : marks?.(position, bit))}>{bit}</span>
    })}
    <span style={{ marginLeft: 6, fontFamily: 'monospace' }}>{text ?? (value === null ? '' : value)}</span>
  </div>
}

function PositionRow({ positions }) {
  return <div aria-label="bit positions" style={{ display: 'flex', gap: 4, alignItems: 'center', margin: '4px 0' }}>
    <span style={{ minWidth: 92, fontFamily: 'monospace' }}>position</span>
    {positions.map(position => <span key={position} style={{ ...cell(position), minWidth: 26, border: 'none', background: 'transparent', fontSize: '0.8em' }}>{position}</span>)}
  </div>
}

// Tiles for the working values carried by the frame: z, lowest bit, and count.
function WorkingTiles({ frame }) {
  const tiles = [
    { label: 'z (binary)', value: frame.z === null || frame.z === undefined ? '-' : (frame.z.toString(2) || '0') },
    { label: 'lowest bit', value: frame.lowest === null || frame.lowest === undefined ? '-' : String(frame.lowest) },
    { label: 'count', value: String(frame.count ?? 0) },
  ]
  return <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '8px 0' }}>
    {tiles.map(tile => <div key={tile.label} style={{ border: '1px solid var(--border)', borderRadius: 8, padding: '4px 10px', background: 'var(--surface)' }}>
      <small>{tile.label}</small><div style={{ fontFamily: 'monospace', fontWeight: 700 }}>{tile.value}</div>
    </div>)}
  </div>
}

// The loop test as a comparison, copied from the frame's compare data when the frame has one.
function Compare({ frame }) {
  if (!frame.compare) return null
  const { left, right, op, verdict } = frame.compare
  return <p aria-label="loop condition" style={{ fontFamily: 'monospace' }}>
    {left.label} = {left.value} {op} {right.label} ({right.value}). <em>{verdict}</em>
  </p>
}

export default function LearningScene({ scene, beat, run }) {
  const frame = beat?.frame ?? run?.frames?.find(item => PHASES_FOR_SCENE[scene?.id]?.includes(item.phase))
  if (!run || !frame) return <p>{scene?.description ?? ''}</p>

  const { x, y } = run.input
  const xor = x ^ y
  const width = Math.max(4, bitLength(x), bitLength(y), bitLength(xor))
  const positions = Array.from({ length: width }, (_, column) => width - 1 - column)
  const remaining = frame.z === undefined ? null : frame.z
  // z has already been shifted right for the consumed positions. Shifting it back left by `position` lines its
  // lowest remaining bit up with the column being read, so the picture matches the code's bit numbering.
  const zAligned = remaining === null ? null : remaining * 2 ** (frame.position ?? 0)
  const active = CURRENT_POSITION_PHASES.includes(frame.phase) ? frame.position : null
  const showXor = remaining !== null

  // The XOR row marks the columns where x and y differ, which is the key idea of the problem.
  const zMarks = (position, bit) => {
    if (active === position) return HOT
    if (frame.phase === 'xor' && bitAt(x, position) !== bitAt(y, position)) return SOFT
    return bit === 1 ? { fontWeight: 700 } : undefined
  }

  return <div className="p461-learning">
    <section aria-label="Bit comparison">
      <PositionRow positions={positions} />
      <BitRow label={`x = ${x}`} value={x} positions={positions} marks={(position, bit) => (active === position ? HOT : undefined)} />
      <BitRow label={`y = ${y}`} value={y} positions={positions} marks={(position, bit) => (active === position ? HOT : undefined)} />
      <BitRow label="z = x XOR y" value={showXor ? zAligned : null} text={showXor && zAligned !== null ? remaining : ''} positions={positions} marks={zMarks} />
    </section>

    <Compare frame={frame} />

    <section aria-label="Working values">
      <WorkingTiles frame={frame} />
      {frame.phase === 'read' && <p>The highlighted column is position {frame.position}. Its bit is {frame.lowest}.</p>}
      {frame.phase === 'shift' && <p>After the shift, the highlighted column is position {frame.position}, now the lowest bit of z.</p>}
    </section>
  </div>
}
