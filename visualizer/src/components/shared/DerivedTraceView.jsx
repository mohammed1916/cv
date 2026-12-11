import { useState } from 'react';
import StateFlowGraph from './StateFlowGraph';
import './DerivedTraceView.css';

// Shows one traced run of a Python function step by step, for any problem that has a derived trace
// (scripts/flowchart/derive_flowchart.py writes it into derivedFlows.json; nothing here is typed by hand).
//
// Props:
//   code        : the function's exact source text (the JSON's `code`); line numbers are shown from the file.
//   route       : node ids in execution order (the JSON's `route`).
//   states      : the local variables before each route step (the JSON's `states`), aligned with `route`.
//   flow        : { nodes, edges, groups, width, height } (the JSON's `flow`). Each node's `lineno` highlights its line.
//   step        : optional controlled index into `route`. Without it the view keeps its own step (starts at the last).
//   onStep      : optional, called with the new index when Back/Next is used (for controlled use).
//   renderState : optional (state, step) => node. A problem's own array illustration, drawn below the graph.
//                 Omit it and nothing is drawn there.
//   label       : accessible name of the view.
//   caption     : optional small text in the controls bar, e.g. which example the trace ran on.
export default function DerivedTraceView({ code, route, states, flow, step, onStep, renderState, label = 'Trace', caption }) {
  const last = Math.max(0, route.length - 1);
  const [internal, setInternal] = useState(last);
  const controlled = step !== undefined;
  const current = Math.min(Math.max(0, controlled ? step : internal), last);
  const goTo = next => {
    const clamped = Math.min(Math.max(0, next), last);
    if (controlled) onStep?.(clamped);
    else setInternal(clamped);
  };

  const nodeById = Object.fromEntries(flow.nodes.map(node => [node.id, node]));
  // The first line of the function is its smallest node line (the start node), so the code's line 1 maps to it.
  const firstLine = Math.min(...flow.nodes.map(node => node.lineno).filter(n => n != null));
  const activeId = route[current];
  const activeLine = nodeById[activeId]?.lineno;
  const state = states[current] ?? {};
  const entries = Object.entries(state);
  const codeLines = code.split('\n');

  return <section className="dtv" aria-label={label}>
    <div className="dtv__code" aria-label="Code">
      <pre><code>{codeLines.map((text, i) => {
        const line = firstLine + i;
        return <span key={line} className="dtv__line" data-current={line === activeLine}>
          <span className="dtv__no" aria-hidden="true">{line}</span>{text || ' '}
        </span>;
      })}</code></pre>
    </div>

    <div className="dtv__controls">
      <button type="button" onClick={() => goTo(current - 1)} disabled={current <= 0}>Back</button>
      <button type="button" onClick={() => goTo(current + 1)} disabled={current >= last}>Next</button>
      <small>Step {current + 1} of {last + 1}{caption ? ` · ${caption}` : ''}</small>
    </div>

    <div className="dtv__body">
      <div className="dtv__graph">
        <StateFlowGraph nodes={flow.nodes} edges={flow.edges} groups={flow.groups} width={flow.width} height={flow.height}
          active={activeId} route={route.slice(0, current + 1)} label={label} />
      </div>

      <aside className="dtv__state" aria-label={`State at step ${current + 1} of ${last + 1}`}>
        <header className="dtv__state-head">
          <strong>State</strong>
          <span>step {current + 1} of {last + 1}</span>
        </header>
        {nodeById[activeId]?.title && <code className="dtv__state-code">{nodeById[activeId].title}</code>}
        {entries.length === 0
          ? <p className="dtv__state-empty">No variables yet.</p>
          : <dl className="dtv__state-list">
            {entries.map(([key, value]) => <div key={key} className="dtv__state-row">
              <dt>{key}</dt>
              <dd>{Array.isArray(value) ? `[${value.join(', ')}]` : JSON.stringify(value)}</dd>
            </div>)}
          </dl>}
      </aside>
    </div>

    {renderState && <div className="dtv__array">{renderState(state, current)}</div>}
  </section>;
}
