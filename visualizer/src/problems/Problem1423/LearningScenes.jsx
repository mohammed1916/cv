// Scenes for the guided story. Edge-case scenes use their own fixed deck; implementation scenes show the trace frame in the beat.
import { edgeRun, edgeInvalid, edgeAnswers, swapTotals } from './learningSteps'
import { parseInput } from './algorithm'
export { getLearningSteps } from './learningSteps'

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

// The row of cards, with the cards taken from the left and right of a snapshot highlighted.
function Row({ cards, leftCount = 0, rightCount = 0 }) {
  const n = cards.length
  return <div aria-label="Cards in a row" className="guided-learning__pieces">
    {cards.map((value, i) => {
      const taken = i < leftCount || i >= n - rightCount
      return <Chip key={i} label={`${value}`} tone={taken ? 'taken' : 'left'} />
    })}
  </div>
}

function EdgeScene({ id }) {
  const run = edgeRun(id)
  const totals = swapTotals(run)
  return <>
    <Row cards={run.input.cards} leftCount={run.input.k} />
    <p>Take {run.input.k} of {run.input.cards.length} cards. The totals checked by the swap loop are: {[run.frames[0].snapshot.total, ...totals].join(', ')}.</p>
    <output aria-label="Answer">Answer: {edgeAnswers[id]}</output>
  </>
}

function SizeScene() {
  let message
  try { parseInput(JSON.stringify(edgeInvalid)); message = 'Accepted.' } catch (error) { message = error.message }
  return <>
    <p>Example rejected by the parser:</p>
    <output aria-label="Parser message">{JSON.stringify(edgeInvalid)} gives: {message}</output>
  </>
}

// One implementation scene shows the snapshot of the frame its beat came from.
function TraceScene({ run, beat }) {
  const snap = beat?.step?.snapshot ?? run.frames.at(-1).snapshot
  return <>
    <Row cards={run.input.cards} leftCount={snap.leftCount} rightCount={snap.rightCount} />
    <p aria-label="Trace totals">Total: {snap.total} · best: {snap.best}</p>
  </>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <><p>The input is one object: the card values and k. The output is one number, the best total.</p><Chip label="cards" /><Chip label="k" /></>
  if (id === 'goal') return <p>Exactly k cards are taken, each from an end. The choice is how many come from the left.</p>
  if (id === 'why-window') return <><p>Cards taken from the two ends leave one block in the middle.</p><Row cards={run.input.cards} leftCount={run.input.k} /></>
  if (id === 'why-swap') return <p>A swap changes the total by the new card minus the returned card.</p>
  if (id === 'why-best') return <p>The best of the k plus one splits is the answer.</p>
  if (id === 'alt-brute-force') return <p>Brute force sums every split directly: O(k squared) time.</p>
  if (id === 'alt-prefix-sums') return <p>Prefix sums make each split one lookup: O(n) time and O(n) extra space.</p>
  if (id === 'alt-window') return <p>Subtracting the smallest window of n minus k cards from the total gives the same answer in O(n) time.</p>
  if (id === 'chosen-approach') return <p>Swap one card at a time and record the best: O(k) time and O(1) extra space.</p>
  if (id === 'edge-size-limits') return <SizeScene />
  if (id.startsWith('edge-')) return <EdgeScene id={id} />
  return <TraceScene run={run} beat={beat} />
}
