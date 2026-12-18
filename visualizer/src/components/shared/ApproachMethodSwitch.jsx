import { useEffect, useMemo, useState } from 'react';
import './ApproachMethodSwitch.css';

// Interactive Lab: choose the method whose code is shown. The main solution keeps the existing code panel
// (children). An alternate shows its summary, cost and Python, a stage list with step controls over its own
// trace, and a check that it gives the same answer as the visual on the current input.
// With no alternates, children render unchanged.
const fmt = v => {
  if (typeof v === 'bigint') return v.toString();
  if (v === null || v === undefined) return String(v);
  if (typeof v === 'object') return JSON.stringify(v, (_, x) => (typeof x === 'bigint' ? x.toString() : x));
  return String(v);
};
const normalise = v => (Array.isArray(v) ? v.map(normalise).map(x => JSON.stringify(x)).sort() : v);
const same = (a, b) => JSON.stringify(normalise(a), (_, x) => (typeof x === 'bigint' ? x.toString() : x)) === JSON.stringify(normalise(b), (_, x) => (typeof x === 'bigint' ? x.toString() : x));
const SKIP = new Set(['phase', 'message', 'states', 'array', 'tight', 'index', 'digit', 'part', 'result']);

function Trace({ alt, frames, position, setPosition }) {
  const frame = frames[position];
  const active = frame.phase;
  const extra = Object.entries(frame).filter(([key, value]) => !SKIP.has(key) && value !== undefined);
  return <div className="approach-switch__trace">
    <ol className="approach-switch__stages" aria-label="Stages">
      {alt.phases.map(stage => <li key={stage.id} className={stage.id === active ? 'is-current' : ''} title={stage.description}>{stage.label}</li>)}
    </ol>
    <div className="approach-switch__controls">
      <button type="button" onClick={() => setPosition(Math.max(0, position - 1))} disabled={position === 0}>← Back</button>
      <span role="status">Step {position + 1} of {frames.length}</span>
      <button type="button" onClick={() => setPosition(Math.min(frames.length - 1, position + 1))} disabled={position === frames.length - 1}>Next →</button>
    </div>
    <input type="range" min={0} max={frames.length - 1} value={position} onChange={event => setPosition(Number(event.target.value))} aria-label="Trace step" />
    <p className="approach-switch__message">{frame.message}</p>
    {extra.length > 0 && <dl className="approach-switch__fields">{extra.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{fmt(value)}</dd></div>)}</dl>}
    {Array.isArray(frame.array) && <p className="approach-switch__array" aria-label="Array">[{frame.array.map(fmt).join(', ')}]</p>}
    {Array.isArray(frame.states) && frame.states.length > 0 && <table className="approach-switch__states">
      <caption>Live states after this digit ({frame.states.length})</caption>
      <thead><tr><th>state</th><th>prefixes</th></tr></thead>
      <tbody>{frame.states.slice(0, 16).map(state => <tr key={state.key}><td>{fmt(state.key)}</td><td>{fmt(state.count)}</td></tr>)}</tbody>
    </table>}
    {Array.isArray(frame.states) && frame.states.length > 16 && <p className="approach-switch__more">+ {frame.states.length - 16} more states</p>}
    <p className="approach-switch__active" data-phase={active}>Stage: {alt.phases.find(stage => stage.id === active)?.label ?? active}</p>
  </div>;
}

export default function ApproachMethodSwitch({ alternatives = [], definition, run, input, children }) {
  const [picked, setPicked] = useState('main');
  const [position, setPosition] = useState(0);
  const alt = alternatives.find(item => item.id === picked) || null;

  // The alternate's own trace for the current input; a parse or run error is shown instead of a trace.
  const traced = useMemo(() => {
    if (!alt) return null;
    try {
      const parsed = definition.parse(input);
      const trace = alt.trace ? alt.trace(parsed) : null;
      const got = alt.solve(parsed);
      return { trace, got, error: null };
    } catch (error) {
      return { trace: null, got: undefined, error: error.message };
    }
  }, [alt, definition, input]);

  useEffect(() => { setPosition(0); }, [picked, input]);

  if (!alternatives.length) return children;
  const mainName = definition.approaches?.[0]?.name ?? 'Main solution';
  const check = (() => {
    if (!alt) return null;
    if (traced?.error) return { ok: false, text: `Could not run this method on this input: ${traced.error}` };
    const want = run?.result;
    return same(traced.got, want)
      ? { ok: true, text: `Same answer as the visual: ${fmt(traced.got)}` }
      : { ok: false, text: `Differs: this method gives ${fmt(traced.got)}, the visual gives ${fmt(want)}` };
  })();
  const frames = traced?.trace?.frames ?? [];
  const position_ = Math.min(position, Math.max(0, frames.length - 1));

  return <div className="approach-switch">
    <div className="approach-switch__tabs" role="group" aria-label="Method">
      <button type="button" aria-pressed={!alt} onClick={() => setPicked('main')}>{mainName}</button>
      {alternatives.map(item => <button key={item.id} type="button" aria-pressed={alt?.id === item.id} onClick={() => setPicked(item.id)}>{item.name}</button>)}
    </div>
    {!alt && children}
    {alt && <section className="approach-switch__body" aria-label={`${alt.name} method`}>
      <p className="approach-switch__cost">{alt.time} time · {alt.space} space</p>
      <p>{alt.intuition}</p>
      {check && <p className={`approach-switch__check${check.ok ? ' is-ok' : ' is-off'}`} role="status">{check.text}</p>}
      {frames.length > 0 && <Trace alt={alt} frames={frames} position={position_} setPosition={setPosition} />}
      <pre className="approach-switch__code"><code>{alt.python}</code></pre>
    </section>}
  </div>;
}
