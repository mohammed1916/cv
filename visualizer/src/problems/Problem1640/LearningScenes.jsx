import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Each scene shows the run's arr and pieces. Implementation beats also mark the position the trace is on.
export default function LearningScenes({ scene, beat, run }) {
  const { arr, pieces } = run.input
  const current = beat?.step?.i ?? -1
  const matched = beat?.step?.snapshot?.used ?? []
  return <>
    <p>{beat?.narration}</p>
    <div className="guided-learning__pieces" aria-label="arr and pieces">
      <div>
        <small>arr</small>
        <div>{arr.map((value, k) => <span key={k} className="guided-learning__piece" data-current={k === current ? 'true' : undefined} data-matched={k < (beat?.step?.snapshot?.i ?? 0) ? 'true' : undefined}>{value}</span>)}</div>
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
