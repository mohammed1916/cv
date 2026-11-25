import { fromLevelOrder } from '../../components/shared/binaryTree.js'
import BinaryTreeView from '../../components/shared/BinaryTreeView'

// Unique scene for Problem 298: the tree with the run length written under each visited node,
// the current node and the edge that extended or restarted a run.
export default function LongestConsecutiveScene({ run, step }) {
  const root = fromLevelOrder(run.input)
  const states = {}
  const labels = {}
  for (const [path, length] of Object.entries(step.runs)) {
    states[path] = 'done'
    labels[path] = `run ${length}`
  }
  if (step.current !== null) {
    states[step.current] = step.phase === 'extend' ? 'extend' : step.phase === 'restart' ? 'restart' : 'current'
  }

  return <div className="p298-scene">
    <section aria-label="Tree">
      <h4>Tree: each node shows the length of the consecutive run that ends there</h4>
      <BinaryTreeView root={root} states={states} labels={labels} label="Tree with run lengths" />
    </section>
    <p className="p298-status">
      Best so far: <strong>{step.best}</strong>
      {step.parent !== null && step.current !== null ? ' · the highlighted child is compared with its parent' : ''}
    </p>
    <style>{`
      .p298-scene{display:flex;flex-direction:column;gap:12px}
      .p298-scene h4{margin:0 0 6px;font-size:12px}
      .p298-status{margin:0;font-size:12px}
    `}</style>
  </div>
}
