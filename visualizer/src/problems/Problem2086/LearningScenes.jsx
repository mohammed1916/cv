import { useState } from 'react';
import { definition } from './definition';
import { altCode, edgeExamples, CASES, caseFrames, FLOW, FLOW_NAMES } from './learningSteps';
import StateFlowGraph from '../../components/shared/StateFlowGraph';
import HamsterRowVisual from './HamsterRowVisual';

// Scene area only: each sentence lives in the lesson caption, so text scenes draw nothing here.
// Example scenes show the authored input and its answer from the same solver.
const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const muted = { fontSize: 12, color: 'var(--text-dim, #64748B)', margin: 0 };
const linkButton = { border: 'none', background: 'none', color: '#4F46E5', fontWeight: 600, cursor: 'pointer', padding: 0, font: 'inherit' };
const card = { border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px', display: 'grid', gap: 8, justifyItems: 'center', alignContent: 'start', minWidth: 0 };

// Which case shows each state or transition in action, for the "Show the case" link in the graph popup.
const CASE_FOR = {
  loop: 'case-skip', check: 'case-skip', next: 'case-skip', right: 'case-right', left: 'case-left', fail: 'case-fail', done: 'case-done',
  'check>next': 'case-skip', 'check>right': 'case-right', 'right>next': 'case-right', 'check>left': 'case-left', 'left>next': 'case-left',
  'check>fail': 'case-fail', 'loop>done': 'case-done',
};

// One case: the smallest input that reaches it, the state just before, and the state the code produces.
// Clicking a state or arrow in the graph switches the cards to that state's case, and they stay on it.
function CaseScene({ item: sceneCase, seekBeat }) {
  const [shownId, setShownId] = useState(sceneCase.id);
  const item = CASES.find(entry => entry.id === shownId) ?? sceneCase;
  const { before, after } = caseFrames(item);
  const route = [before.node, ...after.flowPath];
  // Popup extra: a link to the case that shows this state or transition, unless it is this case.
  const renderDetails = open => {
    const caseId = CASE_FOR[open.id];
    if (!caseId || caseId === sceneCase.id || !seekBeat) return null;
    return <button type="button" style={{ ...linkButton, justifySelf: 'start' }} onClick={() => seekBeat(beat => beat.caseId === caseId)}>
      Go to the lesson for this case →
    </button>;
  };
  return <div style={{ display: 'grid', gap: 12, width: '100%' }}>
    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, textAlign: 'center' }} aria-live="polite">
      Showing: {item.title}{item.id !== sceneCase.id ? ' (picked in the graph)' : ''}
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, alignItems: 'stretch' }}>
      <section style={card} aria-label="State before this case">
        <strong style={{ fontSize: 13 }}>If the state is</strong>
        <HamsterRowVisual step={before} />
      </section>
      <section style={{ ...card, borderColor: '#C7D2FE', background: '#F5F7FF' }} aria-label="State this case produces">
        <strong style={{ fontSize: 13, color: '#312E81' }}>→ the code produces</strong>
        <HamsterRowVisual step={after} />
      </section>
    </div>
    <p style={{ ...muted, textAlign: 'center' }}>Example input "{item.input}", chosen as the smallest one that reaches this case. Route: {route.map(id => FLOW_NAMES[id]).join(' → ')}.</p>
    <StateFlowGraph nodes={FLOW.nodes} edges={FLOW.edges} active={after.node} route={route}
      renderDetails={renderDetails} onOpen={open => { if (CASE_FOR[open.id]) setShownId(CASE_FOR[open.id]); }}
      label={`Solution flow for ${item.title}`} />
    <p style={{ ...muted, textAlign: 'center' }}>Hover a state or an arrow for a short explanation; click it for details.</p>
  </div>;
}

// Closing scene: the answer for your input, the cases it uses, and the way to the full step-by-step run.
function YourInputScene({ run, onExit }) {
  const used = new Set(run.frames.flatMap(frame => frame.flowPath));
  // The empty-cell case is the check → next edge (every hamster also passes check, so the node alone says nothing).
  const edges = new Set();
  run.frames.forEach((frame, i) => {
    const route = i ? [run.frames[i - 1].node, ...frame.flowPath] : frame.flowPath;
    route.slice(1).forEach((id, j) => edges.add(`${route[j]}>${id}`));
  });
  const cases = CASES.filter(item => (item.id === 'case-skip' ? edges.has('check>next') : used.has(item.target)));
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'center', width: '100%' }}>
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 15 }} aria-label="Input and output">
      Input: hamsters = "{run.input.s}" → Output: {run.result}
    </p>
    <p style={{ ...muted, textAlign: 'center' }}>Cases your input uses: {cases.map(item => item.title).join(' · ')}</p>
    {onExit && <button type="button" onClick={onExit} style={{ border: 'none', borderRadius: 8, padding: '8px 16px', background: '#4F46E5', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
      Watch every step in the interactive view →
    </button>}
  </div>;
}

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
  if (caseItem) return <CaseScene item={caseItem} seekBeat={seekBeat} />;
  if (id === 'your-input') return run ? <YourInputScene run={run} onExit={onExit} /> : null;
  if (id === 'expected-answer') return <output aria-label="Expected answer">{run ? `Answer: ${run.result}` : ''}</output>;
  if (altCode[id]) return <pre aria-label="Alternative solution" style={{ margin: 0, padding: 12, borderRadius: 8, background: 'var(--surface2)', fontSize: 13, overflowX: 'auto' }}>{altCode[id]}</pre>;
  const edge = { 'edge-lone': 'lone', 'edge-pair': 'pair', 'edge-chain': 'chain', 'edge-end': 'end', 'edge-none': 'none', 'edge-impossible': 'impossible', 'edge-shared': 'shared' }[id];
  if (edge) return <ExampleRun example={edgeExamples[edge]} />;
  return null;
}
