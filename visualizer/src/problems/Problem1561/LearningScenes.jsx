import { buildTrace, parseInput } from './algorithm'
import { edgeExamples } from './learningSteps'

export { getLearningSteps } from './learningSteps'

const ROLES = ['Alice', 'you', 'Bob']

// Piles sorted from largest, each labelled with its role in its triple (Alice, you, Bob).
// upTo marks piles already dealt out; active marks the triple being dealt this round (indices into the sorted list).
function PileStrip({ piles, upTo = piles.length, active = [] }) {
  const ordered = [...piles].sort((a, b) => b - a)
  return <div className="guided-learning__pieces" aria-label="Piles sorted from largest">
    {ordered.map((value, i) => {
      const tone = active.includes(i) ? 'active' : i < upTo ? 'taken' : 'waiting'
      return <span key={i} className="guided-learning__piece" data-tone={tone} data-role={ROLES[i % 3]}>
        {value}<small> {ROLES[i % 3]}</small>
      </span>
    })}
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
    if (!step) return <p role="status">Nothing to show for this step.</p>
    const { snapshot } = step
    const dealt = snapshot.round >= 0 ? 3 * (snapshot.round + 1) : 0
    const [top, mine] = snapshot.triple.length ? snapshot.triple : [null, null]
    return <>
      <p role="status">{step.message}</p>
      <PileStrip piles={snapshot.ordered} upTo={dealt} active={snapshot.triple} />
      {mine !== null && <p>This round Alice takes <strong>{snapshot.ordered[top]}</strong> and you take the highlighted middle pile, <strong>{snapshot.ordered[mine]}</strong>, which is added to your coins.</p>}
      <p>Your coins so far: <strong>{snapshot.coins}</strong></p>
    </>
  }
  if (edgeExamples[id]) return <EdgeExample id={id} />
  if (!run) return null
  return <>
    <p>On this input you have {run.input.piles.length / 3} rounds. Each round gives you the middle pile of the top three.</p>
    <PileStrip piles={run.input.piles} />
  </>
}
