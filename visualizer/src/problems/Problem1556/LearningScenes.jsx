import { getLearningSteps, groupIndex, TRACE_PHASE } from './learningSteps.js'

export { getLearningSteps }

// Each scene shows its narration and the digits of the current input, coloured by group counted from the right.
export default function LearningScenes({ scene, run }) {
  const digits = String(run.input)
  const beats = getLearningSteps({ scene, run })
  const isTrace = Boolean(TRACE_PHASE[scene.id])
  return <>
    {beats.map((beat, k) => <p key={k}>{beat.narration}</p>)}
    <div aria-label="Digits grouped from the right" className="guided-learning__pieces">
      {digits.split('').map((d, i) => <span key={i} className="guided-learning__piece" data-tone={`g${groupIndex(digits.length, i)}`}>{d}</span>)}
    </div>
    {isTrace && beats[0]?.step && <p aria-label="Output so far"><code>{beats.at(-1).step.snapshot.out || ' '}</code></p>}
  </>
}
