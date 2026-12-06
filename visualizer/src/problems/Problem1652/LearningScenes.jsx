// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import { EDGE_EXAMPLES, getLearningSteps, windowFor } from './learningSteps'

export { getLearningSteps }

function Ring({ values, window = [], focus = null, sum = null }) {
  return <div role="img" aria-label="Circular values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {values.map((v, i) => <div key={i} data-index={i} style={{
      minWidth: 52, padding: '6px 8px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
      border: `${i === focus ? 2 : 1}px solid ${i === focus ? 'var(--text)' : 'var(--border)'}`,
      background: window.includes(i) ? 'color-mix(in srgb, var(--info) 30%, transparent)' : 'transparent', color: 'var(--text)',
    }}><div>{v}</div><small>{i}</small></div>)}
    {sum !== null && <output style={{ alignSelf: 'center', fontFamily: 'monospace' }}>sum {sum}</output>}
  </div>
}

// The answer list as it is built. Filled slots show their sum, empty slots show a dash, and the current position is outlined.
function OutputRow({ output, focus }) {
  return <div aria-label="Answer so far" style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 8 }}>
    <span style={{ alignSelf: 'center' }}>Answer:</span>
    {output.map((v, i) => <div key={i} style={{
      minWidth: 44, padding: '4px 6px', boxSizing: 'border-box', textAlign: 'center', fontFamily: 'monospace',
      border: `${i === focus ? 2 : 1}px solid ${i === focus ? 'var(--text)' : 'var(--border)'}`,
      background: v === null ? 'transparent' : 'color-mix(in srgb, var(--primary) 20%, transparent)', color: 'var(--text)',
    }}>{v === null ? '-' : v}<small> {i}</small></div>)}
  </div>
}

function FrameRing({ step }) {
  const { values, index, window, sum, output } = step.snapshot
  const terms = window?.length ? window.map(j => `code[${j}]=${values[j]}`).join(' + ') : null
  return <>
    <Ring values={values} window={window ?? []} focus={index} sum={sum} />
    {terms && <p>{sum === null ? `Window read: ${terms}` : `${terms} = ${sum}`}</p>}
    {output && <OutputRow output={output} focus={index} />}
  </>
}

export default function LearningScenes({ scene, run, beat }) {
  const { code: values, k } = run.input
  const n = values.length
  const focusIndex = 0

  if (scene.id === 'input-output') return <><p>A circular list of {n} values and k = {k}.</p><Ring values={values} /></>
  if (scene.id === 'expected-output') return <><p>The answer, one entry per position:</p><Ring values={run.result} /></>
  const edge = EDGE_EXAMPLES.find(example => example.scene === scene.id)
  if (edge) {
    const { code: edgeValues, k: edgeK } = JSON.parse(edge.input)
    const edgeFocus = { 'circular-forward': 3, 'circular-backward': 0 }[scene.id] ?? 0
    return <><p>Example: {edge.label}, position {edgeFocus}, shift {edgeK}.</p><Ring values={edgeValues} window={windowFor(edgeFocus, edgeValues.length, edgeK)} focus={edgeFocus} /></>
  }
  if (scene.id === 'read-original' || scene.id === 'self-excluded') return <><p>Position {focusIndex} with its window:</p><Ring values={values} window={windowFor(focusIndex, n, k)} focus={focusIndex} /></>
  if (scene.id === 'window-picture' || scene.id === 'modular-index' || scene.id === 'independent-positions') return <><p>Position {focusIndex} of this input reads:</p><Ring values={values} window={windowFor(focusIndex, n, k)} focus={focusIndex} /></>
  if (scene.id === 'prepare-output' || scene.id === 'choose-window' || scene.id === 'write-sum' || scene.id === 'return-result') {
    const step = beat?.step
    if (!step) return <p role="status">Nothing to show for this step.</p>
    return <><p role="status">{step.message}</p><FrameRing step={step} /></>
  }
  return <p>{beat?.narration}</p>
}
