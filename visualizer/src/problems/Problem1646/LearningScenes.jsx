// Scenes for the guided story. Each picture comes from the same run that drives the walkthrough.
import { getLearningSteps } from './learningSteps.js'

export { getLearningSteps }

// The generated array as cells. Each cell is tagged with the pointer role it plays in the current step.
const ArrayStrip = ({ values, index = null, half = null, best = null, finalIndex = null }) => <div aria-label="Generated array" style={{ display: 'flex', gap: 4, flexWrap: 'wrap', margin: '8px 0' }}>
  {values.map((v, i) => {
    const isWrite = i === index
    const isSource = half !== null && (i === half || (index % 2 === 1 && i === half + 1))
    const isMax = best !== null && v === best && !isWrite
    const isFinal = finalIndex !== null && v === best && i === finalIndex
    const tag = i === index ? 'i' : i === half ? 'half' : (index % 2 === 1 && i === half + 1) ? 'half+1' : ''
    return <div key={i} data-index={i} style={{
      minWidth: 44, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6, boxSizing: 'border-box',
      border: `${isWrite ? 2 : 1}px solid ${isWrite ? 'var(--text)' : 'var(--border)'}`,
      background: isWrite ? 'var(--primary)' : isSource ? 'color-mix(in srgb, var(--warning) 28%, transparent)' : isMax || isFinal ? 'var(--surface2)' : 'var(--surface)',
      color: isWrite ? 'var(--on-primary, #fff)' : 'var(--text)', fontWeight: isWrite ? 700 : 400,
    }}>
      <div>{v}</div>
      <small>{i}</small>
      <div style={{ fontSize: 10, minHeight: 12 }}>{tag}</div>
    </div>
  })}
</div>

export default function LearningScenes({ scene, run, beat }) {
  const n = run?.input?.n
  const finalValues = run ? (run.frames.at(-1)?.snapshot?.values ?? []) : []
  const step = beat?.step
  const snapshot = step?.snapshot

  if (scene.id.startsWith('trace-')) {
    if (!snapshot) return <p role="status">{beat?.narration}</p>
    const { values, index, half, value, best } = snapshot
    return <>
      <ArrayStrip values={values} index={index} half={half} best={best} />
      {value !== null && value !== undefined && <p>Written value at index {index}: <strong>{value}</strong>. Running maximum: <strong>{best}</strong>.</p>}
      <p role="status">{beat.narration}</p>
    </>
  }

  if (scene.id === 'chosen-bottom-up') return <>
    <p>Chosen approach for n = {n ?? 'the current input'}: the array is filled left to right, and the running maximum is the answer.</p>
    <ArrayStrip values={finalValues} best={run?.result ?? null} finalIndex={finalValues.indexOf(run?.result)} />
  </>

  if (scene.id === 'half-index-link' && run) return <>
    <p>Each index points back to its half. Example from this run, n = {n}:</p>
    <ArrayStrip values={finalValues} index={Math.min(n, finalValues.length - 1)} half={Math.floor(Math.min(n, finalValues.length - 1) / 2)} />
  </>

  return <>
    {run && <p>Current input: n = {n}. Largest value: <strong>{run.result}</strong></p>}
    {run && finalValues.length > 0 && <ArrayStrip values={finalValues} best={run.result} finalIndex={finalValues.indexOf(run.result)} />}
  </>
}
