// Scenes for the guided story. Edge-case scenes use authored examples; implementation scenes draw from the trace beat.
import { edgeExamples, targetRows, matchingRemoval, EDGE_EXAMPLE } from './learningSteps.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }

function TargetTable({ input }) {
  const rows = targetRows(input)
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p>Start words: {input.startWords.map(word => <span key={word} style={chip}>{word} </span>)}</p>
    <ul aria-label="Target results" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4 }}>
      {rows.map(row => <li key={row.target} style={chip}>{row.target}: {row.result === 'no' ? 'not obtained' : `obtained, remove ${row.result.replace(/^yes \(remove (.)\)$/, '$1')}`}</li>)}
    </ul>
  </div>
}

function ExampleAnswer({ example }) {
  const input = edgeExamples[example]
  const result = (targetRows(input).filter(row => row.result !== 'no')).length
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <TargetTable input={input} />
    <output aria-label="Answer for this example">{`Count: ${result}`}</output>
  </div>
}

// Trace beat for the implementation scenes: the state after this operation.
function StepState({ step }) {
  const rows = step.rows ?? []
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <ul aria-label="Target progress" style={{ listStyle: 'none', padding: 0, display: 'grid', gap: 4 }}>
      {rows.map((row, index) => <li key={`${row.target}-${index}`} style={{ ...chip, fontWeight: index === step.current ? 700 : 400 }}>
        {row.target}: removing {row.removing}, {row.result}
      </li>)}
    </ul>
    <small>Obtained so far: {step.count}</small>
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (id === 'input-output') return <>
    <p>Input: start words and target words, each a list of lowercase words with no repeated letter inside a word.</p>
    {run ? <TargetTable input={run.input} /> : <TargetTable input={edgeExamples.mixed} />}
  </>
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{`Count: ${run ? run.result : 0}`}</output>
  </>
  if (EDGE_EXAMPLE[id]) return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer example={EDGE_EXAMPLE[id]} />
  </>
  if (id === 'word-rule') return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer example="rearranged" />
  </>
  if (['letter-set', 'try-one-removal', 'one-lookup'].includes(id)) return <>
    <p>{beat?.narration}</p>
    {matchingRemoval(edgeExamples.rearranged.startWords, edgeExamples.rearranged.targetWords[0]) && <p aria-label="Example removal">
      {`Removing ${matchingRemoval(edgeExamples.rearranged.startWords, edgeExamples.rearranged.targetWords[0])} from ${edgeExamples.rearranged.targetWords[0]} leaves a start word.`}
    </p>}
  </>
  if (beat?.step) return <StepState step={beat.step} />
  return <p>{beat?.narration ?? ''}</p>
}
