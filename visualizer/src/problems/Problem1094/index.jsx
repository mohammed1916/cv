import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases, inputLabel, complexity, examples } from './algorithm'

const definition = {
  question: "Decide whether a car with a fixed capacity can carry all passengers on trips with pick-up and drop-off stops.",
  intuition: "We do this step and repeat it for each trip and then for each stop, until the load goes over capacity or every stop has been checked.",
  approaches: [
    { name: "Difference array sweep", intuition: "Add passengers at each pick-up stop and subtract them at drop-off, then accumulate along the stops and compare with capacity.", time: "O(t + S)", space: "O(S)" },
  ],
  number: '1094',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel,
  url: 'https://leetcode.com/problems/car-pooling/',
  complexity,
  examples,
}

export default function CarPooling() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ step }) => {
    const { capacity, delta, load, stop } = step.state
    return <div>
      <div role="img" aria-label="Load by stop" style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 120, fontFamily: 'monospace', fontSize: '.7rem' }}>
        {delta.map((change, index) => {
          const showLoad = step.phase === 'sweep' && index <= stop
          const bar = showLoad ? Math.max(0, load) : 0
          const over = showLoad && bar > capacity
          return <div key={index} data-stop={index} style={{ width: 18, textAlign: 'center' }}>
            <div style={{ height: `${Math.min(100, bar * 14)}px`, background: over ? '#dc2626' : 'var(--accent, #0891b2)', opacity: showLoad ? 1 : 0.2 }} />
            <div>{index}</div>
            <div>{change !== 0 ? (change > 0 ? `+${change}` : change) : ''}</div>
          </div>
        })}
      </div>
      <p aria-label="Capacity">{`Capacity ${capacity}${step.phase === 'sweep' ? ` · load ${load}` : ''}`}</p>
    </div>
  }} renderReasoning={() => <>
    <p><strong>Net changes:</strong> pickup and drop-off at the same stop are combined first, so a passenger leaving and another boarding at one stop are not counted twice.</p>
    <p><strong>Sweep:</strong> the running load is checked after each stop, which is the largest load possible there.</p>
  </>} />
}
