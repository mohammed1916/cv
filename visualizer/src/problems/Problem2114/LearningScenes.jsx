// Scenes for the guided story. Requirement scenes show an authored example; implementation scenes show the trace beat.
import { edgeExamples, getLearningSteps, wordCount } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

// Each sentence with its word count, so the spaces-plus-one rule is visible.
function CountRow({ sentences }) {
  const counts = sentences.map(wordCount)
  const best = Math.max(...counts)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {sentences.map((sentence, i) => <span key={i} style={chip}>"{sentence}" → {counts[i]}</span>)}
    </div>
    <output aria-label="Largest count for this example">{`Largest word count: ${best}`}</output>
  </div>
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const { counts = [], best, i, message } = step
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{message}</strong></p>
    <small>{i !== undefined && i >= 0 ? `sentence ${i + 1}` : 'all sentences counted'}</small>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Counts so far">
      {counts.length ? counts.map((count, index) => <span key={index} style={chip}>{index + 1}: {count}</span>) : <em>no counts yet</em>}
    </div>
    <output aria-label="Best so far">{`Best so far: ${best ?? 0}`}</output>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: a JSON array of 1 to 12 lowercase sentences, with single spaces between words. Output: one number, the largest word count.</p>
    {run?.input?.sentences && <CountRow sentences={run.input.sentences} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? `${run.result}` : ''}</output>
  </>
  if (id === 'word-count-rule') return <>
    <p>Words are separated by single spaces, so word count = spaces + 1.</p>
    <CountRow sentences={edgeExamples.laterMax} />
  </>
  if (id === 'edge-one-word') return <CountRow sentences={edgeExamples.single} />
  if (id === 'edge-ties') return <CountRow sentences={edgeExamples.ties} />
  if (id === 'edge-later-max') return <CountRow sentences={edgeExamples.laterMax} />
  if (id === 'edge-first-max') return <CountRow sentences={edgeExamples.firstMax} />
  if (id === 'edge-max-length') return <CountRow sentences={edgeExamples.maxLength} />
  if (id === 'edge-many-sentences') return <CountRow sentences={edgeExamples.manySentences} />
  if (id === 'edge-spacing') return <p role="note">Double spaces and empty words are rejected by the input check, so every count is exact.</p>
  if (id === 'edge-empty') return <p role="note">An empty array is rejected by the input check. The answer needs at least one sentence.</p>
  if (beat?.step) return <StepState step={beat.step} />
  return <p>{beat?.narration ?? getLearningSteps({ scene, run })[0]?.narration}</p>
}
