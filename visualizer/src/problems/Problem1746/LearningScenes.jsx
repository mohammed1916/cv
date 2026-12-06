// Scenes for the guided story. Edge scenes show their authored example; implementation scenes show the trace state.
import { getLearningSteps } from './learningSteps.js';
export { getLearningSteps } from './learningSteps.js';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The example values, with the value that was squared shown as its square.
function ExampleRow({ values, answer }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {values.map((value, i) => <span key={i} style={chip}>{value}</span>)}
    </div>
    <output aria-label="Answer for this example">{`Best sum after one squaring: ${answer}`}</output>
  </div>;
}

// The array as cells, with a pointer under the value the current frame processed.
function CellStrip({ values, current }) {
  return <div role="group" aria-label="Array cells" style={{ display: 'grid', gap: 4, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {values.map((value, i) => <span key={i} aria-current={i === current ? 'step' : undefined}
        style={{ ...chip, minWidth: 34, textAlign: 'center', outline: i === current ? '2px solid var(--accent, #3b82f6)' : 'none', opacity: current >= 0 && i > current ? 0.45 : 1 }}>{value}</span>)}
    </div>
    <div aria-hidden="true" style={{ display: 'flex', flexWrap: 'wrap', gap: 4, justifyContent: 'center' }}>
      {values.map((_, i) => <span key={i} style={{ minWidth: 34, textAlign: 'center', color: 'var(--accent, #3b82f6)' }}>{i === current ? '^' : ''}</span>)}
    </div>
  </div>;
}

// The running sums at the frame's position, drawn from the trace rows.
function TraceState({ run, step }) {
  const rows = step.index < 0 ? run.rows : run.rows.slice(0, step.index + 1);
  return <div style={{ display: 'grid', gap: 8 }}>
    <p><strong>{step.message}</strong></p>
    <CellStrip values={run.input} current={step.index} />
    <table aria-label="Running sums so far">
      <thead><tr><th>Value</th><th>Ending here, no square</th><th>Ending here, with square</th></tr></thead>
      <tbody>{rows.map((row, i) => <tr key={i} className={i === step.index ? 'is-current' : ''}>
        <td>{row.x}</td><td>{row.noSq}</td><td>{row.withSq}</td>
      </tr>)}</tbody>
    </table>
    <small>Best with the square so far: {step.snapshot.best}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  if (beat?.step && run) return <TraceState run={run} step={beat.step} />;
  if (beat?.example) return <ExampleRow values={beat.example} answer={beat.answer} />;
  if (scene.id === 'input-output' && run) return <ExampleRow values={run.input} answer={run.result} />;
  if (scene.id === 'expected-answer' && run) return <output aria-label="Expected answer">{`Answer: ${run.result}`}</output>;
  return null;
}
