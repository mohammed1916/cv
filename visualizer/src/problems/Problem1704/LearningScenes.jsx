// Scenes for the guided story. Text scenes explain the rule; picture scenes use the same trace run as the walkthrough.
import { edgeExamples, getLearningSteps, runFor } from './learningSteps.js'

export { getLearningSteps }

const VOWELS = 'aeiouAEIOU'

function Letters({ text, active = -1, half }) {
  return <div className="guided-learning__pieces">
    {[...text].map((ch, i) => <span key={i} className="guided-learning__piece"
      data-tone={half !== undefined && i >= half ? 'right' : 'left'}
      aria-current={i === active ? 'step' : undefined}
      style={VOWELS.includes(ch) ? { fontWeight: 700 } : undefined}>{ch}</span>)}
  </div>
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (id === 'split') return <><p role="status">{run.frames.find(f => f.phase === 'split')?.message}</p><Letters text={run.input} half={run.input.length / 2} /></>
  if (id === 'left' || id === 'right') {
    const frames = run.frames.filter(f => f.phase === id)
    const last = frames.at(-1)
    return <><p role="status">{last?.message}</p><Letters text={run.input} half={run.input.length / 2} active={last?.index ?? -1} /></>
  }
  if (id === 'done') return <><p role="status">{run.frames.at(-1).message}</p><Letters text={run.input} half={run.input.length / 2} /></>
  if (edgeExamples[id]) {
    const edge = runFor(edgeExamples[id])
    return <><p>Example input: {edgeExamples[id]}</p><Letters text={edge.input} half={edge.input.length / 2} /></>
  }
  return null
}
