// Guided-story scenes for Reverse Bits. Every picture is drawn from one frame of the same run the walkthrough uses.
// The frames come from algorithm.js buildTrace: n is the remaining input, result is the reversed prefix built so far.

const IMPLEMENTATION_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-take-bit': frame => frame.phase === 'take-bit',
  'impl-shift': frame => frame.phase === 'shift',
  'impl-done': frame => frame.phase === 'done',
}

export function getLearningSteps({ scene, run }) {
  if (!run) return []
  const filter = IMPLEMENTATION_FILTERS[scene.id]
  if (!filter) return []
  return run.frames.filter(filter).map(frame => ({ title: scene.title, narration: frame.why, frame }))
}

const toBits = value => (value >>> 0).toString(2).padStart(32, '0')

// One 32-cell row. Index 0 on the left is bit 31; the rightmost cell is bit 0, the lowest bit.
function BitRow({ label, bits, takeBit, newBit }) {
  return <div className="rb-row">
    <div className="rb-label">{label}</div>
    <div className="rb-bits" aria-label={`${label} bits`}>
      {bits.split('').map((bit, index) => {
        const position = 31 - index
        const classes = ['rb-bit']
        if (bit === '1') classes.push('rb-bit--one')
        if (takeBit === position) classes.push('rb-bit--take')
        if (newBit === position) classes.push('rb-bit--new')
        return <span key={position} className={classes.join(' ')}>{bit}</span>
      })}
    </div>
  </div>
}

export default function ReverseBitsLearningScene({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.[0]
  if (!frame) return null
  const isTake = frame.phase === 'take-bit'
  // During take-bit, the lowest bit of n is read and the same position in result receives it.
  const takeBit = isTake ? 0 : null
  const newBit = isTake ? 0 : null
  const caption = {
    'impl-start': 'Start: result is 0 and no bit has moved yet.',
    'impl-take-bit': `Read bit ${frame.bit} from the lowest position of n and OR it into the right end of result.`,
    'impl-shift': 'Shift n right by one, so the next bit down becomes the lowest.',
    'impl-done': `All 32 bits have been moved. Result = ${frame.result}.`,
  }[scene.id] ?? frame.why

  return <div className="rb-scene" aria-label={scene.title}>
    <BitRow label="n (lowest bit on the right)" bits={toBits(frame.n)} takeBit={takeBit} />
    <BitRow label="result (new bit appended on the right)" bits={toBits(frame.result)} newBit={newBit} />
    <div className="rb-positions"><span>31 (MSB)</span><span>0 (LSB)</span></div>
    <p className="rb-note">{caption}</p>
    <style>{`
      .rb-scene{display:flex;flex-direction:column;gap:10px}
      .rb-row{display:flex;flex-direction:column;gap:4px}
      .rb-label{font-size:12px;font-weight:600;color:var(--text)}
      .rb-bits{display:grid;grid-template-columns:repeat(32,minmax(0,1fr));gap:2px;font-family:monospace}
      .rb-bit{display:flex;align-items:center;justify-content:center;height:24px;border:1px solid var(--border);border-radius:3px;background:#f3f4f6;color:#6b7280;font-size:11px}
      .rb-bit--one{background:#dbeafe;color:#1e3a8a;font-weight:700}
      .rb-bit--take{outline:2px solid #f59e0b;background:#fde68a;color:#0f172a}
      .rb-bit--new{outline:2px solid #22c55e}
      .rb-positions{display:flex;justify-content:space-between;font-size:10px;color:var(--text-muted)}
      .rb-note{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
