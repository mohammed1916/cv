// Scenes for the guided story. Edge-case scenes show their authored example; trace scenes show the frame's state.
import { buildTrace } from './algorithm';
import { edgeExamples, EDGE_EXAMPLE_KEYS, IMPLEMENTATION_PHASES } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Tower limits as bars. The peak is filled; the arm anchors are labelled when a trace frame gives them.
function Heights({ heights, peak = -1, l = -1, r = -1 }) {
  return <div aria-label="Tower limits" style={{ display: 'flex', gap: 8, alignItems: 'flex-end', justifyContent: 'center', height: 120 }}>
    {heights.map((h, k) => {
      const role = k === peak ? 'peak' : k === l ? 'left anchor' : k === r ? 'right anchor' : '';
      return <div key={k} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
        <div style={{ width: 28, height: h * 4, background: k === peak ? 'var(--primary)' : 'var(--surface2)', border: '1px solid var(--border)', borderRadius: '4px 4px 0 0' }} />
        <span style={chip}>{h}</span>
        <small style={{ color: 'var(--text)' }}>{role}</small>
      </div>;
    })}
  </div>;
}

// Authored example with its computed best total, so the scene and its answer always agree.
function ExampleScene({ values }) {
  const { result } = buildTrace({ maxHeights: values });
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Heights heights={values} />
    <output aria-label="Best total for this example">{`Best total: ${result}`}</output>
  </div>;
}

// Trace beat: the frame's peak, anchors and arm sums after this operation.
function TraceState({ step, heights }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Heights heights={heights} peak={step.peak} l={step.l} r={step.r} />
    <p><strong>{step.message}</strong></p>
    <small style={chip}>{`left sums ${step.left.join(', ')} · right sums ${step.right.join(', ')}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const heights = run?.input?.maxHeights ?? [];
  if (beat?.step) return <TraceState step={beat.step} heights={heights} />;
  if (id === 'input-output') return <>
    <p>Input: tower limits as a JSON list. Output: one number, the largest mountain total.</p>
    <Heights heights={heights} />
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    <output aria-label="Expected answer">{run ? String(run.result) : ''}</output>
  </>;
  if (id === 'mountain-rule') return <>
    <p>One peak, heights that never rise away from it, and each tower capped at its limit.</p>
    <Heights heights={edgeExamples.descending} peak={0} />
  </>;
  if (EDGE_EXAMPLE_KEYS[id]) return <ExampleScene values={edgeExamples[EDGE_EXAMPLE_KEYS[id]]} />;
  if (id in IMPLEMENTATION_PHASES) return <p role="status">This phase has no frames for the current input.</p>;
  return <Heights heights={heights} />;
}
