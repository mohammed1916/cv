import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const Chip = ({ label }) => <span className="guided-learning__piece">{label}</span>

// Every picture comes from the same run that the walkthrough uses.
export default function LearningScenes({ scene, run }) {
  const id = scene.id
  if (!run) return null

  if (['clean', 'triples', 'tail', 'done'].includes(id)) {
    const frames = run.frames.filter(frame => frame.phase === id)
    return <>
      <div className="guided-learning__pieces" aria-label="Digits">{run.digits.split('').map((d, i) => <Chip key={i} label={d} />)}</div>
      {frames.length
        ? <ul>{frames.map((frame, i) => <li key={i}>{frame.message}</li>)}</ul>
        : <p>This phase does not run for the current input.</p>}
    </>
  }

  if (id === 'input-output' || id === 'expected-output') {
    return <>
      <p>Input: {run.input}</p>
      <div className="guided-learning__pieces" aria-label="Blocks">{run.blocks.map((b, i) => <Chip key={i} label={b} />)}</div>
      <p>Output: {run.result}</p>
    </>
  }

  if (id === 'chosen-approach' || id === 'greedy-idea' || id === 'why-triples' || id === 'tail-rule') {
    return <div className="guided-learning__pieces">{run.blocks.map((b, i) => <Chip key={i} label={b} />)}</div>
  }

  return <div className="guided-learning__pieces" aria-label="Current input">
    <Chip label={`digits ${run.digits}`} />
    {run.blocks.map((b, i) => <Chip key={i} label={b} />)}
  </div>
}
