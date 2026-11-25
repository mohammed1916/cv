import { DPTable } from '../../components/shared'
import './RangeSumQuery2D-ImmutableVisualizer.css'

// Unique scene for Problem 304: the padded prefix table with the cell being built or the query corner,
// and the query rectangle written out so its inclusion-exclusion terms are readable.
export default function RangeSumQuery2DScene({ run, step }) {
  const { row1, col1, row2, col2 } = run.input
  const answered = step.result !== null

  return (
    <div className="range-sum-query2-d--immutable-panel">
      <div className="range-sum-query2-d--immutable-panel-body">
        <div className="range-sum-query2-d--immutable-step-info">
          <h3>{step.message}</h3>
        </div>
        <DPTable title="Padded prefix sums" values={step.sums} activeCell={step.active ?? undefined} />
        <p>
          Query rows {row1}..{row2}, columns {col1}..{col2}.
          {answered && <> sumRegion = <strong>{step.result}</strong></>}
        </p>
      </div>
    </div>
  )
}
