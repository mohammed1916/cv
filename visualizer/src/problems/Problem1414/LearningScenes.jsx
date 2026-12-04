// Scene visuals for the guided story. Edge scenes show their own fixed trace; implementation scenes show their frame.
import { buildTrace } from './algorithm.js'
import { EDGE_EXAMPLES, getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

function Picks({ picks }) {
  return <div className="guided-learning__pieces">
    {picks.map((pick, i) => <span key={i} className="guided-learning__piece">{pick}</span>)}
  </div>
}

export default function LearningScenes({ scene, beat }) {
  const step = beat?.step
  if (scene.id in EDGE_EXAMPLES) {
    const trace = buildTrace(EDGE_EXAMPLES[scene.id])
    return <>
      <p>{beat?.narration}</p>
      <Picks picks={trace.frames.at(-1).snapshot.picks} />
    </>
  }
  if (step) {
    const { remaining, picks, fibs, chosen } = step.snapshot
    return <>
      <p>{beat.narration}</p>
      <p>Remaining: <strong>{remaining}</strong> · Picks so far: {picks.length ? picks.join(' + ') : 'none'}</p>
      {scene.id === 'pick-largest' && <Picks picks={fibs.filter(f => f <= remaining).slice(-1).concat([])} />}
      {scene.id === 'build-fibonacci' && <Picks picks={fibs} />}
      {chosen !== null && scene.id === 'subtract-pick' && <Picks picks={[chosen]} />}
    </>
  }
  return <p>{beat?.narration ?? scene.title}</p>
}
