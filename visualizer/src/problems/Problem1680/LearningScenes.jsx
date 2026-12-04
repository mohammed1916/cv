import { getLearningSteps } from './learningSteps'

export { getLearningSteps }

// The terms written so far, with the current term marked. Drawn from the same frame the narration uses.
function Tape({ step }) {
  const i = step?.snapshot?.i
  if (!i) return null
  return <div className="guided-learning__pieces" aria-label="Binary tape so far">
    {Array.from({ length: i }, (_, k) => k + 1).map(v => <span key={v} className="guided-learning__piece"
      data-tone={v === i ? 'current' : 'done'} title={`${v} = ${v.toString(2)}`}>{v.toString(2)}</span>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const beats = getLearningSteps({ scene, run })
  return <>
    {beats.map((b, k) => <div key={k}>
      <p>{b.narration}</p>
      <Tape step={b.step} />
    </div>)}
  </>
}
