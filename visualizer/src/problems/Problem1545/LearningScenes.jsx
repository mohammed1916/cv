// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
export { getLearningSteps } from './learningSteps'

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function Bits({ run, upTo }) {
  const bits = run.input.n >= 1 ? stringBits(run.input.n) : []
  return <div className="guided-learning__pieces" aria-label={`S${run.input.n} first bits`}>
    {bits.slice(0, upTo).map((bit, i) => <Chip key={i} label={`${i + 1}:${bit}`} tone={bit === '1' ? 'g1' : 'g0'} />)}
  </div>
}

// Small full strings are only drawn for the teaching scenes; the walk never builds one.
function stringBits(n) {
  let s = '0'
  for (let i = 2; i <= Math.min(n, 4); i++) {
    const inv = [...s].map(c => (c === '0' ? '1' : '0')).join('')
    s = `${s}1${[...inv].reverse().join('')}`
  }
  return [...s]
}

export default function LearningScenes({ scene, run }) {
  const { n, k } = run.input
  const id = scene.id
  const frames = run.frames

  if (id === 'input-output') return <><p>n = {n} and k = {k}. The answer is bit {k} of S({n}).</p><p role="status">Answer: {run.result}</p></>
  if (id === 'bit-string') return <><p>S(1) = "0". Each level appends a 1 and the reversed inverse of the level before.</p><Bits run={run} upTo={8} /></>
  if (id.startsWith('edge-')) return <><p>Input: n = {n}, k = {k}.</p><p role="status">Answer: {run.result}</p></>
  if (id.startsWith('req-') || id === 'halving' || id === 'mirror-idea' || id === 'parity-idea') return <><p>Position {k} in S({n}) walks down the levels, and the answer is {run.result}.</p></>
  if (id === 'build-whole-string' || id === 'recurse-with-string' || id === 'descend-with-parity' || id === 'chosen-descent') return <><p>{id === 'chosen-descent' ? 'The walk visits one level per step and keeps a single flag.' : 'Compare the cost of each method for this n.'}</p><p>Levels for n = {n}: {n}. Length of S({n}): {2 ** n - 1}.</p></>
  const stage = frames.filter(f => f.phase === id).at(-1)
  return <>
    <p role="status">{stage?.message ?? 'This phase does not run for this input.'}</p>
    {stage && <p>Level {stage.snapshot.level}, position {stage.snapshot.pos}, inversions {stage.snapshot.flips}.</p>}
  </>
}
