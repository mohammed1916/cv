import PointerRail from '../../components/shared/PointerRail'
import './RangeSumQuery-ImmutableVisualizer.css'

// Unique scene for Problem 303: the input row with the query range, and the prefix row with the
// two prefix entries used by the answer. Reads only the frame it is given.
export default function RangeSumScene({ run, step }) {
  const { left, right } = run.input
  const building = step.phase === 'build'
  const pointers = building
    ? [{ id: 'build', label: 'build', index: step.index, tone: 'primary' }]
    : [{ id: 'L', label: 'L', index: left, tone: 'primary' }, { id: 'R', label: 'R', index: right, tone: 'warning' }]
  const answered = step.result !== null
  const prefixPointers = answered
    ? [{ id: 'left', label: `prefix[L]=${step.prefix[left]}`, index: left, tone: 'warning' },
      { id: 'right', label: `prefix[R+1]=${step.prefix[right + 1]}`, index: right + 1, tone: 'primary' }]
    : []

  return (
    <div className="range-sum-query--immutable-viz">
      <div className="range-sum-query--immutable-step-info">
        <h3>{step.message}</h3>
      </div>
      <PointerRail title="Input range" values={run.input.nums} range={{ start: left, end: right }} pointers={pointers} />
      <PointerRail
        title="Prefix sums"
        values={step.prefix}
        pointers={prefixPointers}
        note={answered ? `answer ${step.result}` : 'Build once, then answer every query in O(1).'}
      />
    </div>
  )
}
