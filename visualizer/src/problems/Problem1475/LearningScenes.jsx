import IndexedSequence from '../../components/shared/IndexedSequence'
import { StackLane } from '../../components/shared/AlgorithmStatePrimitives'
import { buildTrace } from './algorithm'
import { edgeInputs, discountSources } from './learningSteps'

export { getLearningSteps } from './learningSteps'

// Edge-case scenes: a small table of the fixed input, where each discount came from, and the final price.
function EdgeTable({ prices }) {
  const trace = buildTrace(prices)
  const from = discountSources(trace)
  return <table className="guided-table">
    <thead><tr><th>Position</th><th>Price</th><th>Discount from</th><th>Final price</th></tr></thead>
    <tbody>{prices.map((price, i) => <tr key={i}>
      <td>{i}</td><td>{price}</td><td>{from[i] === undefined ? 'none' : `position ${from[i]}`}</td><td>{trace.result[i]}</td>
    </tr>)}</tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const narration = <p>{beat?.narration}</p>

  if (edgeInputs[scene.id]) return <>{narration}<EdgeTable prices={edgeInputs[scene.id]} /></>

  // Implementation scenes: the trace snapshot for this one frame.
  const step = beat?.step
  if (step) {
    const s = step.snapshot
    return <>
      {narration}
      <IndexedSequence label="Prices, with the running result" length={s.prices.length}
        valueAt={i => `${s.prices[i]} → ${s.result[i]}`} active={s.current ?? -1}
        roleAt={i => (s.stack.includes(i) ? 'waiting' : '')} />
      <StackLane title="Waiting positions (stack, top last)" items={s.stack.map(i => `${i}: ${s.prices[i]}`)} />
    </>
  }

  // Problem scenes show the current run's prices and final prices.
  if ((scene.id === 'input-output' || scene.id === 'expected-result') && run) {
    return <>
      {narration}
      <IndexedSequence label="Prices, with the final price" length={run.input.length}
        valueAt={i => `${run.input[i]} → ${run.result[i]}`} active={-1} roleAt={() => ''} />
    </>
  }

  return narration
}
