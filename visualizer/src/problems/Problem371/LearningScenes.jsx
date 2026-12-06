// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
// Bits are shown least significant bit on the right, so each column is one place value.

const SCENE_TITLES = {
  start: 'Binary view',
  check: 'Carry left?',
  xor: 'XOR adds without carrying',
  carry: 'AND finds carries, then shift',
  update: 'Replace a and b',
  complete: 'Sum is in a',
}

// The frames for one scene. A scene id that names a phase shows only that phase; any other id shows every frame.
function framesFor(scene, run) {
  if (!run) return []
  const own = run.frames.filter(frame => frame.phase === scene.id)
  return own.length ? own : run.frames
}

export function getLearningSteps({ scene, run }) {
  return framesFor(scene, run).map(frame => ({
    title: SCENE_TITLES[frame.phase] ?? scene.title,
    narration: frame.why,
    frame,
  }))
}

const WIDE = 32
const bitsOf = (value, width) => (value >>> 0).toString(2).padStart(width, '0')

// Number of columns needed to show every value in the frame. Negative values need all 32 bits.
function widthFor(frame) {
  const values = [frame.x, frame.y, frame.partial, frame.carry].filter(v => v !== null && v !== undefined)
  if (values.some(v => v < 0)) return WIDE
  const longest = Math.max(1, ...values.map(v => v.toString(2).length))
  return Math.min(WIDE, longest + 1)
}

// One row of bit cells. marks maps a column index to a highlight kind.
function BitRow({ label, value, width, marks = {} }) {
  if (value === null || value === undefined) return null
  const text = bitsOf(value, width)
  return <div className="guided-learning__bitrow" style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0', fontFamily: 'monospace' }}>
    <span style={{ minWidth: 160 }}>{label}</span>
    <span aria-label={`${label} bits`} style={{ display: 'inline-flex', gap: 2 }}>
      {[...text].map((bit, column) => {
        const mark = marks[column]
        const background = mark === 'both' ? 'var(--primary)' : mark === 'one' ? 'var(--surface-strong, #dbeafe)' : 'var(--surface)'
        const color = mark === 'both' ? 'var(--on-primary, #fff)' : 'var(--text)'
        return <span key={column} style={{ width: 14, textAlign: 'center', borderRadius: 3, border: '1px solid var(--border)', background, color, fontWeight: bit === '1' ? 700 : 400 }}>{bit}</span>
      })}
    </span>
    <b>{value}</b>
  </div>
}

// Columns where both a and b have a 1: these are the carries that AND picks out.
function columnMarks(frame, width, kind) {
  const marks = {}
  if (frame.x === null || frame.y === null || frame.x === undefined || frame.y === undefined) return marks
  const x = bitsOf(frame.x, width)
  const y = bitsOf(frame.y, width)
  for (let column = 0; column < width; column++) {
    const both = x[column] === '1' && y[column] === '1'
    const one = x[column] !== y[column]
    if (kind === 'xor' && one) marks[column] = 'one'
    if (kind === 'xor' && both) marks[column] = 'both'
    if (kind === 'carry' && both) marks[column] = 'both'
  }
  return marks
}

// The carry row is the AND result moved one column left. Its bits are drawn in the same width.
function shiftedMarks(frame, width) {
  const marks = {}
  if (frame.carry === null || frame.carry === undefined) return marks
  const text = bitsOf(frame.carry, width)
  for (let column = 0; column < width; column++) if (text[column] === '1') marks[column] = 'both'
  return marks
}

function FrameBody({ frame, scene }) {
  const width = widthFor(frame)
  const kind = frame.phase
  return <div>
    <p>{frame.message}</p>
    {kind === 'start' && <>
      <BitRow label="a" value={frame.x} width={width} />
      <BitRow label="b" value={frame.y} width={width} />
    </>}
    {kind === 'check' && <>
      <BitRow label="a" value={frame.x} width={width} />
      <BitRow label="b (carry still to add)" value={frame.y} width={width} />
      <p>Round {frame.round}. {frame.y === 0 ? 'The loop stops.' : 'Another round starts.'}</p>
    </>}
    {kind === 'xor' && <>
      <BitRow label="a" value={frame.x} width={width} marks={columnMarks(frame, width, 'xor')} />
      <BitRow label="b" value={frame.y} width={width} marks={columnMarks(frame, width, 'xor')} />
      <BitRow label="partial = a XOR b" value={frame.partial} width={width} />
      <p>Light cells mark columns with one 1: XOR keeps that bit. Dark cells mark columns with two 1s: XOR gives 0 there, and the carry step handles them.</p>
    </>}
    {kind === 'carry' && <>
      <BitRow label="a AND b" value={frame.x & frame.y} width={width} marks={columnMarks(frame, width, 'carry')} />
      <BitRow label="carry = (a AND b) << 1" value={frame.carry} width={width} marks={shiftedMarks(frame, width)} />
      <p>Each dark column of a AND b moves one place to the left to become the next carry.</p>
    </>}
    {kind === 'update' && <>
      <BitRow label="new a = partial" value={frame.x} width={width} />
      <BitRow label="new b = carry" value={frame.y} width={width} />
    </>}
    {kind === 'complete' && <>
      <BitRow label="a (sum)" value={frame.x} width={width} />
      <p>Result: <output>{frame.result}</output></p>
    </>}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const frames = framesFor(scene, run)
  if (!frames.length) return <p>{SCENE_TITLES[scene.id] ?? scene.title} does not run for this input.</p>
  return <ol>{frames.map((frame, index) => <li key={index}>
    <FrameBody frame={frame} scene={scene} />
  </li>)}</ol>
}
