// Scenes for the guided story. Pictures come from the fixed edge inputs or from the learner's trace.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

const chip = { minWidth: 30, padding: '3px 6px', textAlign: 'center', fontFamily: 'monospace', fontSize: 12, border: '1px solid var(--border)', borderRadius: 5, color: 'var(--text)' }

// The windows of a short edge input, in order. The window where the scan stopped is outlined.
function WindowStrip({ example }) {
  if (!example.codes) return <p style={{ color: 'var(--text)' }}>{example.windows} windows, too many to list here.</p>
  return <div role="list" aria-label="Windows in order" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 8 }}>
    {example.codes.map((code, i) => <span role="listitem" key={i} style={{ ...chip, borderWidth: i === example.stopAt ? 2 : 1, borderColor: i === example.stopAt ? 'var(--primary)' : 'var(--border)' }}>{code}</span>)}
  </div>
}

function ExampleView({ example }) {
  const shown = example.s.length > 24 ? `${example.s.slice(0, 24)}… (${example.s.length} characters)` : `"${example.s}"`
  return <>
    <p style={{ color: 'var(--text)' }}>Input s = {shown}, k = {example.k}. Codes needed: {example.needed}. Windows: {example.windows}. Answer: {String(example.result)}.</p>
    <WindowStrip example={example} />
    {example.stopAt !== null && <p style={{ color: 'var(--text-dim)' }}>The scan stopped at window {example.stopAt}.</p>}
  </>
}

function StepView({ step }) {
  const { snapshot } = step
  return <p role="status" style={{ color: 'var(--text)' }}>
    {snapshot.window ? `Window "${snapshot.window}". ` : ''}Codes seen: {snapshot.seen.length} of {snapshot.needed}.
  </p>
}

export default function LearningScenes({ scene, beat, run }) {
  return <>
    <p>{beat?.narration}</p>
    {beat?.example && <ExampleView example={beat.example} />}
    {beat?.step && <StepView step={beat.step} />}
    {!beat && run && <p style={{ color: 'var(--text-dim)' }}>{scene.title}</p>}
  </>
}
