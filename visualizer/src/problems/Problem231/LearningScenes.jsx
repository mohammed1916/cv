// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.

const SCENE_TEXT = {
  check: 'The first line tests whether n is at most 0. A power of two is always at least 1, so any value of 0 or less is rejected before any bit work starts.',
  'early-false': 'When n is not positive, the function returns false immediately. No bits are compared, because a non-positive value can never be a power of two.',
  'show-minus-one': 'Next, the code computes m = n - 1. Subtracting one turns the lowest set 1 of n into 0 and turns every bit below it into 1. Bits above that position stay the same.',
  'and-bit': 'The AND is taken bit by bit, from the highest position down. A position keeps a 1 only when both n and n - 1 have a 1 there. Any position where one of them is 0 contributes nothing.',
  result: 'The AND of n and n - 1 is returned as the comparison andValue = 0. A power of two has exactly one set bit, so no bit survives the AND and the result is 0.',
}

// Maps the scene ids used by the story guide to the phase ids that the trace uses.
const PHASE_FOR_SCENE = {
  check: 'check',
  'early-false': 'early-false',
  'show-minus-one': 'show-minus-one',
  'show-nminus1': 'show-minus-one',
  'and-bit': 'and-bit',
  result: 'result',
}

const CELL = {
  base: { minWidth: 26, textAlign: 'center', fontFamily: 'monospace', padding: '4px 0', borderRadius: 6, border: '1px solid var(--border)', display: 'inline-block' },
  plain: { background: 'var(--surface)', color: 'var(--text)' },
  hot: { background: 'var(--primary)', color: 'var(--on-primary, #fff)', fontWeight: 700 },
  dim: { background: 'var(--surface)', color: 'var(--text)', opacity: 0.45 },
}

function framesFor(run, sceneId) {
  const phase = PHASE_FOR_SCENE[sceneId]
  if (!run || !phase) return []
  return run.frames.filter(frame => frame.phase === phase)
}

export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (!PHASE_FOR_SCENE[id]) return []
  const frames = framesFor(run, id)
  if (!frames.length) return [{ title: scene.title, narration: 'This step does not run for the current input.' }]
  return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[PHASE_FOR_SCENE[id]]} ${frame.message}`, frame }))
}

// Fixed-width binary digits, most significant first. Positions in `hot` are highlighted.
function BitRow({ label, bits, width, hot = -1 }) {
  return <div aria-label={label} style={{ display: 'flex', alignItems: 'center', gap: 6, margin: '6px 0' }}>
    <span style={{ minWidth: 70, fontFamily: 'monospace' }}>{label}</span>
    {Array.from({ length: width }, (_, k) => {
      const position = width - 1 - k
      const value = bits ? bits[k] : null
      const style = position === hot ? CELL.hot : CELL.plain
      return <span key={k} style={{ ...CELL.base, ...style }} aria-label={`bit ${position}`}>
        {value === null || value === undefined ? '·' : value}
      </span>
    })}
  </div>
}

function bitsOf(value, width) {
  return Array.from({ length: width }, (_, k) => (value >> (width - 1 - k)) & 1)
}

function CheckScene({ frame }) {
  const { compare } = frame
  return <div aria-label="Sign check">
    <p><strong>{compare.left.label}</strong> = {compare.left.value}, compared with {compare.right.label.toLowerCase()} {compare.op} {compare.right.value}.</p>
    <p>{compare.verdict}</p>
  </div>
}

function MinusOneScene({ frame }) {
  const { n, m, width } = frame
  const lowest = n & -n
  const lowIndex = Math.round(Math.log2(lowest))
  return <div aria-label="Subtract one">
    <BitRow label={`n = ${n}`} bits={bitsOf(n, width)} width={width} hot={lowIndex} />
    <BitRow label={`n - 1 = ${m}`} bits={bitsOf(m, width)} width={width} hot={lowIndex} />
    <p>The lowest set 1 of n is at position {lowIndex}. In n - 1 that position is 0, and every position below it is 1.</p>
  </div>
}

function AndScene({ frame, run }) {
  const { n, m, width, bit, andBits } = frame
  const frames = run.frames.filter(item => item.phase === 'and-bit')
  const column = width - bit
  return <div aria-label="Bitwise AND">
    <BitRow label={`n = ${n}`} bits={bitsOf(n, width)} width={width} hot={bit} />
    <BitRow label={`n - 1 = ${m}`} bits={bitsOf(m, width)} width={width} hot={bit} />
    <BitRow label="AND so far" bits={andBits} width={width} hot={bit} />
    <p>Column {column} of {width} is bit {bit}: {frame.bitA} AND {frame.bitB} = {frame.bitR}. Bit positions checked so far: {frames.indexOf(frame) + 1} of {frames.length}.</p>
  </div>
}

function ResultScene({ frame }) {
  const { compare, andValue, result } = frame
  return <div aria-label="Result">
    <p><strong>{compare.left.label}</strong> = {andValue}</p>
    <p>{result ? 'The AND is 0, so n is a power of two.' : 'The AND is not 0, so n is not a power of two.'}</p>
  </div>
}

export default function LearningScenes({ scene, run, frame: stepFrame }) {
  const id = scene.id
  const frame = stepFrame || framesFor(run, id)[0]
  const text = SCENE_TEXT[PHASE_FOR_SCENE[id]]

  if (!frame) return <>
    <p>{text}</p>
    <p><em>This step does not run for the current input.</em></p>
  </>

  const phase = PHASE_FOR_SCENE[id]
  return <>
    <p>{text}</p>
    {phase === 'check' && <CheckScene frame={frame} />}
    {phase === 'early-false' && <CheckScene frame={frame} />}
    {phase === 'show-minus-one' && <MinusOneScene frame={frame} />}
    {phase === 'and-bit' && <AndScene frame={frame} run={run} />}
    {phase === 'result' && <ResultScene frame={frame} />}
  </>
}
