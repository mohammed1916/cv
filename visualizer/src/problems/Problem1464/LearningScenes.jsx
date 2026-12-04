// Scenes for the guided story. Text scenes are plain prose; the trace scenes draw from the same frames as the walkthrough.
export { getLearningSteps } from './learningSteps.js'

function ValueRow({ nums, step }) {
  const snap = step?.snapshot ?? {}
  return <div role="img" aria-label="Input values" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
    {nums.map((v, i) => <span key={i} style={{
      padding: '4px 8px', fontFamily: 'monospace', border: `${i === snap.index ? 2 : 1}px solid ${i === snap.index ? 'var(--text)' : 'var(--border)'}`,
      background: i === snap.largestAt ? '#bbf7d0' : i === snap.runnerAt ? '#fde68a' : 'transparent', color: 'var(--text)',
    }}>{v}</span>)}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const text = <div className="guided-learning__caption"><p>{beat?.narration}</p></div>;
  if (beat?.example) {
    const { nums, answer } = beat.example;
    const last = beat.trace.frames.at(-2)?.snapshot ?? {};
    return <div style={{ display: 'grid', gap: 10 }}>
      <ValueRow nums={nums} step={{ snapshot: { index: null, largestAt: last.largestAt, runnerAt: last.runnerAt } }} />
      <p>Largest {last.largest}, runner-up {last.runner}. Product: <strong>{answer}</strong>.</p>
      {text}
    </div>;
  }
  if (beat?.step) {
    const { snapshot } = beat.step;
    return <div style={{ display: 'grid', gap: 10 }}>
      <ValueRow nums={run.input.nums} step={beat.step} />
      <table aria-label="Two largest values" style={{ fontFamily: 'monospace' }}><tbody>
        <tr><th>largest</th><td>{snapshot.largest}</td></tr>
        <tr><th>runner-up</th><td>{snapshot.runner}</td></tr>
      </tbody></table>
      {text}
    </div>;
  }
  return <div style={{ display: 'grid', gap: 10 }}>
    <small aria-label="Stage concept">{scene.title}</small>
    {text}
  </div>;
}
