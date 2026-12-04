// Scenes for the guided story. Edge scenes show their own authored example; implementation scenes show the trace beat.
import { buildTrace } from './algorithm.js'
import { edgeExamples, getLearningSteps } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

// The candy types in eating order, with the candy numbers each type covers.
function TypeRow({ candies }) {
  let total = 0
  return <div style={row} aria-label="Candy types in eating order">
    {candies.map((count, t) => {
      const start = total + 1
      total += count
      return <span key={t} style={chip}>type {t}: candies {start} to {total}</span>
    })}
  </div>
}

function QueryAnswers({ trace }) {
  return <output aria-label="Answers">{`Answers: ${trace.result.map(String).join(', ')}`}</output>
}

// Trace beat for the implementation scenes: the prefix totals and the answers so far.
function TraceState({ step }) {
  const prefix = step.prefix ?? step.snapshot?.prefix ?? []
  const answers = step.snapshot?.answers ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <div style={row} aria-label="Running totals">
      {prefix.map((total, i) => <span key={i} style={chip}>prefix[{i}] = {total}</span>)}
    </div>
    <small>{answers.length ? `Answers so far: ${answers.map(String).join(', ')}` : 'No answers yet'}</small>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: candy counts per type, then queries of [type, day, cap]. Output: one true or false per query.</p>
    {run && <TypeRow candies={run.input.candies} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answers are:</p>
    {run && <output aria-label="Expected answers">{run.result.map(String).join(', ')}</output>}
  </>
  if (edgeExamples[id]) {
    const example = edgeExamples[id]
    const trace = buildTrace(example)
    return <>
      <p>{beat?.narration}</p>
      <TypeRow candies={example.candies} />
      <small aria-label="Example query">{`query [type ${example.queries[0][0]}, day ${example.queries[0][1]}, cap ${example.queries[0][2]}]`}</small>
      <QueryAnswers trace={trace} />
    </>
  }
  if (beat?.step) return <TraceState step={beat.step} />
  return <p>{beat?.narration}</p>
}
