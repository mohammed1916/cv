import HeapTreeView from '../../components/shared/HeapTreeView'

// Unique scene for Problem 270: the tree drawn by level, the walk path, and the best candidate.
// It reads only the frame (step) and the run's input, so seeking backward needs no history.
export default function ClosestBstScene({ run, step }) {
  const { values, target } = run.input
  const markFor = index => [
    index === step.current ? 'htv-node--current' : '',
    step.path.includes(index) ? 'htv-node--path' : '',
    index === step.best ? 'htv-node--best' : '',
  ].filter(Boolean).join(' ')
  return <div className="cbst-scene">
    <p className="cbst-facts">Target <b>{target}</b> · closest so far <b>{step.closest}</b></p>
    <HeapTreeView values={values} markFor={markFor} />
    <p className="cbst-legend">Outlined: current node. Blue: nodes on the walk. Green: best candidate so far.</p>
  </div>
}
