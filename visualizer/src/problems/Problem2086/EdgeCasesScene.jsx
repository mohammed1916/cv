import { useMemo, useState } from 'react';
import './EdgeCasesScene.css';
import { definition } from './definition';
import { HamsterRunStepper } from './HamsterRowVisual';
import { TAGS, edgeCasesFor } from './edgeCases';

// Edge cases split by origin: requirements (fixed) and the chosen strategy (changes with the approach).
// A tag filter dims the cases that do not match; the solver computes each expected output.
export default function EdgeCasesScene({ approach }) {
  const approachId = approach?.id ?? null;
  const groups = useMemo(() => edgeCasesFor(approachId), [approachId]);
  const all = [...groups.requirements, ...groups.strategy];
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(all[0]?.id);
  const [visited, setVisited] = useState(() => new Set());
  const active = all.find(item => item.id === activeId) ?? all[0];
  const counts = Object.fromEntries(TAGS.map(tag => [tag, all.filter(item => item.tag === tag).length]));
  const matches = item => filter === 'All' || item.tag === filter;
  const run = useMemo(() => (active ? definition.build(active.inputExample) : null), [active]);
  const choose = id => { setActiveId(id); setVisited(previous => new Set(previous).add(id)); };

  const pill = item => <button key={item.id} type="button" className="ec-pill" data-active={item.id === active?.id}
    data-dim={!matches(item)} aria-pressed={item.id === active?.id} onClick={() => choose(item.id)}>
    {visited.has(item.id) && item.id !== active?.id && <span className="ec-pill__seen" aria-label="Already stepped through">✓</span>}
    <span className="ec-pill__title">{item.title}</span>
    <span className={`ec-tag ec-tag--${item.tag.toLowerCase()}`}>{item.tag}</span>
  </button>;

  return <div className="ec">
    <div className="ec-head">
      <div className="ec-head__title">
        <strong>Check the edge cases</strong>
        {approach && <span className="ec-strategy"><span aria-hidden="true">⑂</span> Strategy: {approach.label}</span>}
      </div>
      <div className="ec-filters" role="group" aria-label="Filter by pattern">
        {['All', ...TAGS].map(tag => <button key={tag} type="button" className="ec-filter" aria-pressed={filter === tag} data-active={filter === tag}
          onClick={() => setFilter(tag)}>{tag} ({tag === 'All' ? all.length : counts[tag]})</button>)}
      </div>
    </div>

    <div className="ec-columns">
      <section className="ec-col" aria-label="From requirements">
        <h4>From requirements ({groups.requirements.length})</h4>
        <div className="ec-list">{groups.requirements.map(pill)}</div>
      </section>
      <section className="ec-col" aria-label="From the chosen strategy">
        <h4>From {approach ? approach.label.toLowerCase() : 'the strategy'} ({groups.strategy.length})</h4>
        <div className="ec-list">{groups.strategy.length
          ? groups.strategy.map(pill)
          : <p className="ec-empty">This approach adds no strategy-specific cases yet.</p>}</div>
      </section>
    </div>

    {active && <div className="ec-body">
      <article className="ec-explain" aria-live="polite">
        <div className="ec-trace">{active.origin === 'requirements' ? 'Requirement' : 'Strategy'} · {active.derivationTrace}</div>
        <h3>{active.title}</h3>
        <p className="ec-io">Input: <code>"{active.inputExample}"</code> · Expected: <code>{run.result}</code></p>
        <p>{active.description}</p>
        <div className="ec-criteria"><strong>Test criteria</strong><p>{active.testCriteria}</p></div>
      </article>
      <div className="ec-visual">
        {run && <HamsterRunStepper run={run} label={`Edge case ${active.inputExample}`} />}
      </div>
    </div>}
  </div>;
}
