import { definition } from './definition';
import { altCode, edgeExamples, scenes } from './learningSteps';
import HamsterRowVisual from './HamsterRowVisual';

// Scene area only: each sentence lives in the lesson caption, so text scenes draw nothing here.
// Example scenes show the authored input and its answer from the same solver.
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// The three branches of the implementation. Only the branch taken on this step is highlighted.
const BRANCHES = [
  { id: 'right', label: 'Right cell is empty', action: 'Place a bucket at i + 1' },
  { id: 'left', label: 'Right blocked, left empty', action: 'Place a bucket at i - 1' },
  { id: 'fail', label: 'Neither neighbour empty', action: 'Return -1' },
];

function DecisionStrip({ branch }) {
  return <div aria-label="Decision branches" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', justifyContent: 'center' }}>
    {BRANCHES.map(item => {
      const active = item.id === branch;
      return <div key={item.id} data-active={active} style={{
        padding: '6px 10px', borderRadius: 8, fontSize: 12, minWidth: 160,
        border: `1px solid ${active ? '#4F46E5' : 'var(--border)'}`,
        background: active ? '#EEF2FF' : 'transparent',
        color: active ? '#312E81' : 'var(--text-dim, #64748B)',
        fontWeight: active ? 600 : 400,
      }}>
        <div>{item.label}</div>
        <div>→ {item.action}</div>
      </div>;
    })}
  </div>;
}

function ExampleRun({ example }) {
  const run = definition.build(example.hamsters);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{JSON.stringify(example.hamsters)}</span>
    <output aria-label="Answer for this example">{`Answer: ${run.result}`}</output>
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>;
  if (id === 'edge-lone') return <ExampleRun example={edgeExamples.lone} />;
  if (id === 'edge-pair') return <ExampleRun example={edgeExamples.pair} />;
  if (id === 'edge-chain') return <ExampleRun example={edgeExamples.chain} />;
  if (altCode[id]) return <pre aria-label="Alternative solution" style={{ margin: 0, padding: 12, borderRadius: 8, background: 'var(--surface2)', fontSize: 13, overflowX: 'auto' }}>{altCode[id]}</pre>;
  if (id === 'edge-end') return <ExampleRun example={edgeExamples.end} />;
  if (id === 'edge-none') return <ExampleRun example={edgeExamples.none} />;
  if (id === 'edge-impossible') return <ExampleRun example={edgeExamples.impossible} />;
  if (id === 'edge-shared') return <ExampleRun example={edgeExamples.shared} />;
  if (beat?.step) return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <HamsterRowVisual step={beat.step} />
    <DecisionStrip branch={beat.step.branch} />
    {beat.step.phase === 'done' && beat.step.result !== undefined && <output aria-label="Expected answer">{`Answer: ${beat.step.result}`}</output>}
  </div>;
  return null;
}
