import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// Each scene shows its narration and the operation list, with the entries this scene concerns highlighted.
export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  const focus = new Set(beats.map(beat => beat.step?.index).filter(index => index >= 0))
  const logs = run?.input ?? []
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    {logs.length > 0 && <div className="guided-learning__pieces" aria-label="Log entries">
      {logs.map((log, i) => <span key={i} className="guided-learning__piece" data-focus={focus.has(i) || undefined}>{log}</span>)}
    </div>}
    {run && <p>Depth after the last entry: <strong>{run.result}</strong></p>}
  </>
}
