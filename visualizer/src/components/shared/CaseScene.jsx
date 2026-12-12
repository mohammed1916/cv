// Shared case-lesson scenes (see caseLessons.js for the data a problem supplies).
//   CaseScene: "If the state is" → "the code produces" for one case, using the problem's own renderState(step),
//              with the solution-flow graph highlighting the case's route. Clicking a state or arrow switches the
//              cards to the case that shows it; its popup links to that case's lesson.
//   YourInputScene: the current input (inputText) and output, the cases this run uses, and the way to the interactive view.
import { useMemo, useState } from 'react';
import StateFlowGraph from './StateFlowGraph';
import { caseFrames, caseForFlowItems, casesUsedBy } from './caseLessons';

// Styling: ui-card, ui-muted and ui-link come from ui-primitives.css.

// focus: the keys the beat's narration names (from caseLearningSteps). A case picked in the graph was not narrated,
// so every key is in focus for it. renderState(step, { focus, previous }) receives the focus and, for the state the
// case produces, the state before it, so the visual can animate what changed from i to i+1.
export function CaseScene({ definition, cases, item: sceneCase, flow, renderState, seekBeat, formatInput = JSON.stringify, focus, terms }) {
  const caseFor = useMemo(() => caseForFlowItems(definition, cases), [definition, cases]);
  const [shownId, setShownId] = useState(sceneCase.id);
  const item = cases.find(entry => entry.id === shownId) ?? sceneCase;
  const { before, after } = caseFrames(definition, item);
  const activeFocus = item.id === sceneCase.id ? (focus ?? []) : Object.keys(terms ?? {});
  const route = [before.node, ...after.flowPath];
  const names = Object.fromEntries(flow.nodes.map(node => [node.id, node.title ?? node.label]));
  const renderDetails = open => {
    const caseId = caseFor[open.id];
    if (!caseId || caseId === sceneCase.id || !seekBeat) return null;
    return <button type="button" className="ui-link" onClick={() => seekBeat(beat => beat.caseId === caseId)}>
      Go to the lesson: {cases.find(entry => entry.id === caseId).title} →
    </button>;
  };
  return <div style={{ display: 'grid', gap: 12, width: '100%' }}>
    <p className="scene-note" style={{ margin: 0, fontSize: 13, fontWeight: 600, textAlign: 'center' }} aria-live="polite">
      Showing: {item.title}{item.id !== sceneCase.id ? ' (picked in the graph)' : ''}
    </p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, alignItems: 'stretch' }}>
      <section className="ui-card" aria-label="State before this case">
        <strong style={{ fontSize: 13 }}>If the state is</strong>
        {renderState(before, { focus: activeFocus, previous: null })}
      </section>
      <section className="ui-card ui-card--accent" aria-label="State this case produces">
        <strong style={{ fontSize: 13, color: 'var(--teach-accent-strong)' }}>→ the code produces</strong>
        {renderState(after, { focus: activeFocus, previous: before })}
      </section>
    </div>
    <p className="ui-muted scene-note" style={{ textAlign: 'center' }}>
      Example input {item.inputLabel ?? formatInput(item.input)}, the smallest one that reaches this case. Route: {route.map(id => names[id] ?? id).join(' → ')}.
    </p>
    <StateFlowGraph nodes={flow.nodes} edges={flow.edges} width={flow.width} height={flow.height} active={after.node} route={route}
      renderDetails={renderDetails} onOpen={open => { if (caseFor[open.id]) setShownId(caseFor[open.id]); }}
      label={`Solution flow for ${item.title}`} />
    <p className="ui-muted scene-note" style={{ textAlign: 'center' }}>Hover a state or an arrow for a short explanation; click it to see its case.</p>
  </div>;
}

export function YourInputScene({ definition, cases, run, onExit, inputText = JSON.stringify(run.input) }) {
  const used = casesUsedBy(definition, cases, run);
  return <div style={{ display: 'grid', gap: 12, justifyItems: 'center', width: '100%' }}>
    <p style={{ margin: 0, fontFamily: 'monospace', fontSize: 15 }} aria-label="Input and output">
      Input: {inputText} → Output: {JSON.stringify(run.result)}
    </p>
    <p className="ui-muted" style={{ textAlign: 'center' }}>Cases your input uses: {used.map(item => item.title).join(' · ') || 'none'}</p>
    {onExit && <button type="button" onClick={onExit} style={{ border: 'none', borderRadius: 8, padding: '8px 16px', background: 'var(--teach-accent)', color: '#fff', fontWeight: 600, cursor: 'pointer' }}>
      Watch every step in the interactive view →
    </button>}
  </div>;
}
