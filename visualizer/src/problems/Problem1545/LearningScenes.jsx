// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
export { getLearningSteps } from './learningSteps'

const Chip = ({ label, tone, marked }) => <span className="guided-learning__piece" data-tone={tone} data-marked={marked ? 'yes' : undefined}>{label}</span>

// Small full strings are only drawn for the teaching scenes; the walk never builds one.
function stringBits(n) {
  let s = '0'
  for (let i = 2; i <= Math.min(n, 4); i++) {
    const inv = [...s].map(c => (c === '0' ? '1' : '0')).join('')
    s = `${s}1${[...inv].reverse().join('')}`
  }
  return [...s]
}

// The strip for one level: positions 1..2^L-1 of S(L), windowed around the pointer.
// Cells left of the center, the center itself, and cells right of it get distinct tones,
// so the picture shows exactly the branch the code takes at this frame.
function LevelStrip({ level, pos, mid, label }) {
  const length = 2 ** level - 1
  const start = Math.max(1, Math.min(pos - 7, length - 14))
  const end = Math.min(length, start + 14)
  const cells = []
  for (let p = start; p <= end; p++) {
    const tone = mid === undefined ? 'g0' : p < mid ? 'g0' : p === mid ? 'g1' : 'g2'
    cells.push(<Chip key={p} label={`${p}`} tone={tone} marked={p === pos} />)
  }
  return <div className="guided-learning__pieces" aria-label={label}>
    <p>{`S${level}: positions ${start} to ${end} of ${length}${mid !== undefined ? `, center ${mid}` : ''}. Marked cell is k = ${pos}.`}</p>
    {cells}
  </div>
}

function Walk({ run }) {
  // Each frame is one level of the walk; show the levels in order with the pointer after each step.
  const steps = run.frames.filter(f => f.phase !== 'start' && f.phase !== 'done')
  return <ol>{steps.map((f, i) => <li key={i}>{`S${f.snapshot.level}: ${f.phase === 'middle' ? 'hit the center' : f.phase === 'mirror' ? `mirror to ${f.snapshot.pos}, flip` : `stay at ${f.snapshot.pos}`}`}</li>)}</ol>
}

export default function LearningScenes({ scene, run }) {
  const { n, k } = run.input
  const id = scene.id
  const frames = run.frames

  if (id === 'input-output') return <><p>n = {n} and k = {k}. The answer is bit {k} of S({n}).</p><LevelStrip level={n} pos={k} label={`S${n} window`} /><p role="status">Answer: {run.result}</p></>
  if (id === 'bit-string') return <><p>S(1) = "0". Each level appends a 1 and the reversed inverse of the level before.</p><div className="guided-learning__pieces" aria-label="first bits">{stringBits(4).slice(0, 8).map((bit, i) => <Chip key={i} label={`${i + 1}:${bit}`} tone={bit === '1' ? 'g1' : 'g0'} />)}</div></>
  if (id.startsWith('edge-')) return <><p>Input: n = {n}, k = {k}.</p><LevelStrip level={n} pos={k} mid={2 ** (n - 1)} label={`S${n} window`} /><p role="status">Answer: {run.result}</p></>
  if (id === 'req-left-half' || id === 'req-right-half' || id === 'req-flip-parity' || id === 'req-single-bit' || id === 'halving' || id === 'mirror-idea' || id === 'parity-idea') {
    return <><LevelStrip level={n} pos={k} mid={2 ** (n - 1)} label={`S${n} window`} /><Walk run={run} /><p>The answer is {run.result}.</p></>
  }
  if (id === 'build-whole-string' || id === 'recurse-with-string') return <><p>Full S({n}) has {2 ** n - 1} bits. Building it costs that much memory.</p></>
  if (id === 'descend-with-parity' || id === 'chosen-descent') return <><p>{id === 'chosen-descent' ? 'The walk visits one level per step and keeps a single flag.' : 'Each level costs constant work.'}</p><Walk run={run} /><p>Levels for n = {n}: {n}. Length of S({n}): {2 ** n - 1}.</p></>
  const stage = frames.filter(f => f.phase === id).at(-1)
  if (!stage) return <p role="status">This phase does not run for this input.</p>
  const { level, pos, flips, mid } = stage.snapshot
  // In a mirror frame the pointer already lives in S(level-1).
  const shownLevel = id === 'mirror' ? level - 1 : level
  return <>
    <p role="status">{stage.message}</p>
    <LevelStrip level={shownLevel} pos={pos} mid={mid ?? 2 ** (shownLevel - 1)} label={`S${shownLevel} window`} />
    <p>Level {level}, position {pos}, inversions {flips}.</p>
  </>
}
