// Shared case-lesson scenes (see caseLessons.js for the data a problem supplies).
//   CaseScene: "If the state is" → "the code produces" for one case, using the problem's own renderState(step),
//              with the solution-flow graph highlighting the case's route. Clicking a state or arrow switches the
//              cards to the case that shows it; its popup links to that case's lesson.
//   YourInputScene: the current input (inputText) and output, the cases this run uses, and the way to the interactive view.
import { useMemo, useState } from 'react';
import StateFlowGraph from './StateFlowGraph';
import { caseFrames, caseForFlowItems, casesUsedBy } from './caseLessons';

const muted = { fontSize: 12, color: 'var(--text-dim, #64748B)', margin: 0 };
const linkButton = { border: 'none', background: 'none', color: '#4F46E5', fontWeight: 600, cursor: 'pointer', padding: 0, font: 'inherit', justifySelf: 'start' };
const card = { border: '1px solid var(--border)', borderRadius: 10, padding: '10px 12px', display: 'grid', gap: 8, justifyItems: 'center', alignContent: 'start', minWidth: 0 };

export function CaseScene({ definition, cases, item: sceneCase, flow, renderState, seekBeat, formatInput = JSON.stringify }) {
  const caseFor = useMemo(() => caseForFlowItems(definition, cases), [definition, cases]);
  const [shownId, setShownId] = useState(sceneCase.id);
  const item = cases.find(entry => entry.id === shownId) ?? sceneCase;
  const { before, after } = caseFrames(definition, item);
  const route = [before.node, ...after.flowPath];
  const names = Object.fromEntries(flow.nodes.map(node => [node.id, node.title ?? node.label]));
  const renderDetails = open => {
    const caseId = caseFor[open.id];
    if (!caseId || caseId === sceneCase.id || !seekBeat) return null;
    return <button type="button" style={linkButton} onClick={() => seekBeat(beat => beat.caseId === caseId)}>
      Go to the lesson: {cases.find(entry => entry.id === caseId).title} →
    </button>;
  };
  return <div style={{ display: 'grid', gap: 12, width: '100%' }}>
    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, textAlign: 'center' }} aria-live="polite">
      Showing: {item.title}{item.id !== sceneCase.id ? ' (picked in the graph)' : ''}
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, alignItems: 'stretch' }}>
      <section style={card} aria-label="State before this case">
        <strong style={{ fontSize: 13 }}>If the state is</strong>
        {renderState(before)}
      </section>
      <section style={{ ...card, borderColor: '#C7D2FE', background: '#F5F7FF' }} aria-label="State this case produces">
        <strong style={{ fontSize: 13, color: '#312E81' }}>→ the code produces</strong>
        {renderState(after)}
      </section>
    </div>
    <p style={{ ...muted, textAlign: 'center' }}>
      Example input {item.inputLabel ?? formatInput(item.input)}, the smallest one that reaches this case. Route: {route.map(id => names[id] ?? id).join(' → ')}.
    </p>
    <StateFlowGraph nodes={flow.nodes} edges={flow.edges} width={flow.width} height={flow.height} active={after.node} route={route}
      renderDetails={renderDetails} onOpen={open => { if (caseFor[open.id]) setShownId(caseFor[open.id]); }}
      label={`Solution flow for ${item.title}`} />
    <p style={{ ...muted, textAlign: 'center' }}>Hover a state or an arrow for a short explanation; click it to see its case.</p>
  </div>;
}

export function YourInputScene({ definition, cases, run, onExit, inputText = JSON.stringify(run.input) }) {
  const used = casesUsedBy(definition, cases, run);
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'center', width: '100%' }}>
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 15 }} aria-label="Input and output">
      Input: {inputText} → Output: {JSON.stringify(run.result)}
    </p>
    <p style={{ ...muted, textAlign: 'center' }}>Cases your input uses: {used.map(item => item.title).join(' · ') || 'none'}</p>
    {onExit && <button type="button" onClick={onExit} style={{ border: 'none', borderRadius: 8, padding: '8px 16px', background: '#4F46E5', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
      Watch every step in the interactive view →
    </button>}
  </div>;
}
