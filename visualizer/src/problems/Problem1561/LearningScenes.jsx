import { buildTrace, parseInput } from './algorithm'
import { edgeExamples } from './learningSteps'

export { getLearningSteps } from './learningSteps'

// Piles sorted from largest, each labelled with its role in its triple (Alice, you, Bob).
function PileStrip({ piles, upTo = piles.length }) {
  const ordered = [...piles].sort((a, b) => b - a)
  const role = ['Alice', 'you', 'Bob']
  return <div className="guided-learning__pieces" aria-label="Piles sorted from largest">
    {ordered.map((value, i) => <span key={i} className="guided-learning__piece" data-tone={i < upTo ? 'taken' : 'waiting'}>
      {value}<small> {role[i % 3]}</small>
    </span>)}
  </div>
}

function EdgeExample({ id }) {
  const input = parseInput(edgeExamples[id])
  const { result, frames } = buildTrace(input)
  return <>
    <p>Example piles: <code>{input.piles.join(', ')}</code>. Your total is <strong>{result}</strong>.</p>
    <PileStrip piles={input.piles} />
    {frames.filter(f => f.phase === 'round').map((f, i) => <p key={i}>{f.message}</p>)}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const id = scene.id
  if (id.startsWith('implement-')) {
    const step = beat?.step
    return <>
      <p role="status">{step?.message ?? 'Nothing to show for this step.'}</p>
      {step?.snapshot && <PileStrip piles={step.snapshot.ordered} upTo={step.snapshot.round >= 0 ? 3 * (step.snapshot.round + 1) : 0} />}
      {step && <p>Your coins so far: <strong>{step.snapshot.coins}</strong></p>}
    </>
  }
  if (edgeExamples[id]) return <EdgeExample id={id} />
  if (!run) return null
  return <>
    <p>On this input you have {run.input.piles.length / 3} rounds. Each round gives you the middle pile of the top three.</p>
    <PileStrip piles={run.input.piles} />
  </>
}
