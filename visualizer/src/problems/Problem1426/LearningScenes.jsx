// Scenes for the guided story. Every picture is drawn from the same trace the walkthrough uses.
import { EDGE_SCENES, ALTERNATIVES, getLearningSteps } from './learningSteps'

export { getLearningSteps }

const Chip = ({ label, tone }) => <span className="guided-learning__piece" data-tone={tone}>{label}</span>

function Values({ values, run }) {
  const present = new Set(values)
  return <div className="guided-learning__pieces" aria-label="Values">
    {values.map((v, i) => <Chip key={i} label={`${v}${present.has(v + 1) ? ' → ' + (v + 1) + ' present' : ''}`} tone={present.has(v + 1) ? 'g1' : undefined} />)}
  </div>
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id
  const edge = EDGE_SCENES.find(item => item.id === id)
  if (edge) return <>
    <p>{beat?.narration}</p>
    <Values values={edge.input} />
    <p role="status">Answer for this example: {edge.answer}.</p>
  </>

  if (id === 'input-output' || id === 'expected-count') return <>
    <p>{beat?.narration}</p>
    {run && <Values values={run.input} />}
  </>

  if (id === 'alt-brute-force' || id === 'alt-sort-binary' || id === 'alt-set-lookup') {
    const alt = ALTERNATIVES.find(item => item.id === id)
    return <>
      <p>{beat?.narration}</p>
      <table className="guided-table">
        <thead><tr><th>Approach</th><th>Time</th><th>Extra space</th></tr></thead>
        <tbody><tr><td>{alt.name}</td><td>{alt.time}</td><td>{alt.space}</td></tr></tbody>
      </table>
    </>
  }

  if (beat?.step) {
    const step = beat.step
    const { current, present, count, value, successor, hit } = step.snapshot
    return <>
      <p>{beat.narration}</p>
      <div aria-label="Values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {run.input.map((v, i) => <span key={i} data-index={i} style={{ padding: '4px 8px', fontFamily: 'monospace', border: `${i === current ? 2 : 1}px solid ${i === current ? 'var(--text)' : 'var(--border)'}` }}>{v}</span>)}
      </div>
      <p>Set: {[...new Set(present)].sort((a, b) => a - b).join(', ') || 'not built yet'}</p>
      {value !== undefined && <p>Checking {value}, successor {successor}: {hit ? 'present' : 'absent'}.</p>}
      <p><strong>Count: {count}</strong></p>
    </>
  }

  // Intuition and selection scenes, and the skip fallback, are text with the shared story.
  return <p>{beat?.narration}</p>
}
