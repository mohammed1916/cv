// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { getLearningSteps, PHASE_IDS } from './learningSteps.js'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

export default function LearningScenes({ scene, run }) {
  if (!run) return null
  const { arr, k } = run.input
  const id = scene.id
  if (PHASE_IDS.includes(id)) {
    const frame = run.frames.filter(f => f.phase === id).at(-1)
    if (!frame) return <p>This phase does not occur for this input.</p>
    const { champion, wins, queue } = frame.snapshot
    return <>
      <p role="status">{frame.message}</p>
      <p>Champion {champion} with {wins} of {k} wins.</p>
      <div className="guided-learning__pieces" aria-label="Waiting line">
        {queue.map((v, i) => <Chip key={i} label={`${v}`} />)}
      </div>
    </>
  }
  if (id === 'input-output') return <>
    <p>The line is {arr.join(', ')} and k is {k}.</p>
    <p>The output is one value: the champion that wins k duels in a row.</p>
  </>
  if (id === 'expected-winner') return <>
    <p>The answer is <strong>{run.result}</strong>.</p>
  </>
  if (id === 'chosen-approach') return <div className="guided-learning__pieces">
    <Chip label="Queue simulation" tone="chosen" /><Chip label="One streak counter" />
  </div>
  if (id === 'max-shortcut' || id === 'large-k-global-max' || id === 'initial-max-stays' || id === 'two-values') return <>
    <p>Largest value: <strong>{Math.max(...arr)}</strong>. Answer: <strong>{run.result}</strong>.</p>
  </>
  return <div className="guided-learning__pieces">
    {arr.map((v, i) => <Chip key={i} label={`${v}`} tone={i === 0 ? 'champion' : undefined} />)}
  </div>
}
