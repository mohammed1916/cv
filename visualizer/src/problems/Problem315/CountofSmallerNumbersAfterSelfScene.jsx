import PointerRail from '../../components/shared/PointerRail'
import './CountofSmallerNumbersAfterSelfVisualizer.css'

// Unique scene for Problem 315: the input with a scan pointer, and the Fenwick rank counts.
// It reads only the frame it is given.
export default function CountofSmallerNumbersAfterSelfScene({ run, step }) {
  const nums = run.input.nums
  const pointers = step.index === null ? [] : [{ id: 'i', label: 'i', index: step.index, tone: 'primary' }]
  const rankPointers = step.rank === null ? [] : [{ id: 'r', label: 'rank', index: step.rank - 1, tone: 'warning' }]
  return <div className="countof-smaller-numbers-after-self-panel">
    <div className="countof-smaller-numbers-after-self-panel-body">
      <div className="countof-smaller-numbers-after-self-step-info"><h3>{step.message}</h3></div>
      <PointerRail title="Input index" values={nums} pointers={pointers} />
      <PointerRail title="Fenwick rank counts" values={step.tree.slice(1)} pointers={rankPointers} note={`ranks: ${step.ranks.join(', ')}`} />
      <strong>answer: [{step.answer.join(', ')}]</strong>
    </div>
  </div>
}
