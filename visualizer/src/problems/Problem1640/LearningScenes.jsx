import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Each scene shows the run's arr and pieces. Implementation beats mark the walk position, the covered prefix,
// and the span of arr that the current piece must equal (or the piece that failed to line up).
export default function LearningScenes({ scene, beat, run }) {
  const { arr, pieces } = run.input
  const step = beat?.step
  const current = step?.i ?? -1
  const matched = step?.snapshot?.used ?? []
  const covered = step?.snapshot?.i ?? 0
  const span = step?.piece ? { from: current, to: current + step.piece.length } : null
  const starter = step && step.phase === 'fail' ? pieces.find(piece => piece[0] === arr[current]) : null
  const failSpan = starter ? { from: current, to: current + starter.length } : null
  const hot = span ?? failSpan
  return <>
    <p>{beat?.narration}</p>
    <div className="guided-learning__pieces" aria-label="arr and pieces">
      <div>
        <small>arr (walk position {current >= 0 ? current : 'start'}, covered {covered} of {arr.length})</small>
        <div>{arr.map((value, k) => <span key={k} className="guided-learning__piece" data-current={k === current ? 'true' : undefined} data-matched={k < covered ? 'true' : undefined} data-span={hot && k >= hot.from && k < hot.to ? (span ? 'match' : 'fail') : undefined}>{value}</span>)}</div>
      </div>
      <div>
        <small>pieces</small>
        {pieces.map((piece, k) => <span key={k} className="guided-learning__piece" data-used={matched.includes(k) ? 'true' : undefined}>piece {k + 1}: [{piece.join(', ')}]</span>)}
      </div>
    </div>
    {scene.id === 'done' || scene.id === 'problem-expected-result'
      ? <output aria-label="Result">Result: {String(run.result)}</output>
      : null}
  </>
}
