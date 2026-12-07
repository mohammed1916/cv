import { definition } from './definition';
import { altCode, edgeExamples, CASES, FLOW, formatInput } from './learningSteps';
import { CaseScene, YourInputScene } from '../../components/shared/CaseScene';
import HamsterRowVisual from './HamsterRowVisual';

// Scene area only: each sentence lives in the lesson caption, so text scenes draw nothing here.
// Example scenes show the authored input and its answer from the same solver.
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const muted = { fontSize: 12, color: 'var(--text-dim, #64748B)', margin: 0 };

function ExampleRun({ example }) {
  const run = definition.build(example.hamsters);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <span style={chip}>{JSON.stringify(example.hamsters)}</span>
    <output aria-label="Answer for this example">{`Answer: ${run.result}`}</output>
  </div>;
}

export default function LearningScenes({ scene, run, onExit, seekBeat }) {
  const id = scene.id;
  const caseItem = CASES.find(item => item.id === id);
  if (caseItem) return <CaseScene definition={definition} cases={CASES} item={caseItem} flow={FLOW} formatInput={formatInput}
    renderState={step => <HamsterRowVisual step={step} />} seekBeat={seekBeat} />;
  if (id === 'your-input') return run ? <YourInputScene definition={definition} cases={CASES} run={run} onExit={onExit} inputText={`hamsters = "${run.input.s}"`} /> : null;
  // Problem stage: both scenes use the current Learning input, so a different input visibly gives a different output.
  if (id === 'input-output' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 14 }}>Input: hamsters = "{run.input.s}"</p>
    <HamsterRowVisual step={run.frames[0]} label="Input hamsters, no buckets yet" />
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 14 }}>Output: <strong>{run.result}</strong></p>
    <p style={muted}>Change it with Learning input above; the output updates.</p>
  </div>;
  if (id === 'expected-answer' && run) return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 14 }}>Input: hamsters = "{run.input.s}"</p>
    {run.result === -1
      ? <p style={{ margin: 0 }}>No placement feeds every hamster, so the answer is <strong>-1</strong>.</p>
      : <HamsterRowVisual step={run.frames.at(-1)} label="One minimal placement of buckets" />}
    <output aria-label="Expected answer" style={{ fontSize: 18, fontFamily: 'monospace' }}>Answer: {run.result}</output>
  </div>;
  if (altCode[id]) return <pre aria-label="Alternative solution" style={{ margin: 0, padding: 12, borderRadius: 8, background: 'var(--surface2)', fontSize: 13, overflowX: 'auto' }}>{altCode[id]}</pre>;
  const edge = { 'edge-lone': 'lone', 'edge-pair': 'pair', 'edge-chain': 'chain', 'edge-end': 'end', 'edge-none': 'none', 'edge-impossible': 'impossible', 'edge-shared': 'shared' }[id];
  if (edge) return <ExampleRun example={edgeExamples[edge]} />;
  return null;
}
