// Scenes for the guided story. Requirement scenes show their authored example; implementation scenes show the trace frame.
import { edgeScenes, substringsOf } from './learningSteps.js'
import { buildTrace, parseInput } from './algorithm.js'
export { getLearningSteps } from './learningSteps.js'

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' }
const row = { display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }

function WordStrip({ word }) {
  return <div style={row} aria-label="Word letters">{word.split('').map((ch, i) => <span key={i} style={chip}>{ch}</span>)}</div>
}

// Every substring of the example, marked wonderful or not, with the answer the trace produces.
function ExampleSubstrings({ word }) {
  const rows = substringsOf(word)
  const answer = buildTrace(parseInput(word)).result
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <WordStrip word={word} />
    <ul aria-label="Substrings of the example" style={{ ...row, listStyle: 'none', padding: 0, margin: 0 }}>
      {rows.map(item => <li key={`${item.start}-${item.end}`} style={{ ...chip, opacity: item.wonderful ? 1 : 0.45 }}>{item.text}{item.wonderful ? ' ✓' : ''}</li>)}
    </ul>
    <output aria-label="Answer for this example">{`Wonderful substrings: ${answer}`}</output>
  </div>
}

// Implementation scene: the state after one scan operation.
function ScanState({ step }) {
  return <table aria-label="Prefix mask update" style={{ borderCollapse: 'collapse', margin: '0 auto' }}>
    <tbody>
      <tr><th scope="row">Letter</th><td style={chip}>{step.ch}</td></tr>
      <tr><th scope="row">Mask (bit 0 = a … bit 9 = j)</th><td style={chip}>{step.mask}</td></tr>
      <tr><th scope="row">Equal earlier prefixes</th><td>{step.same}</td></tr>
      <tr><th scope="row">One bit apart</th><td>{step.oneOff}</td></tr>
      <tr><th scope="row">Running total</th><td>{step.answer}</td></tr>
    </tbody>
  </table>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  if (edgeScenes[id] !== undefined) {
    const word = edgeScenes[id]
    if (word) return <ExampleSubstrings word={word} />
    return <p role="note">The input check rejects this case before any trace starts.</p>
  }
  if (id === 'input-output' || id === 'expected-answer') {
    if (!run) return null
    return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
      <WordStrip word={run.input.word} />
      {id === 'expected-answer' && <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>}
    </div>
  }
  if (id === 'scan' && beat?.step) return <ScanState step={beat.step} />
  if (id === 'done' && beat?.step) return <output aria-label="Result">{`Answer: ${beat.step.answer}`}</output>
  return null
}
