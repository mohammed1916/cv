import { useMemo, useState } from 'react';
import './EdgeCasesPanel.css';

// Edge cases for any problem. Cases come in two groups (from the requirements, and from the chosen strategy);
// a tag filter dims the cases that do not match. build(inputExample) returns the solver run, so expected output
// is computed by the solver, never typed in. renderVisual(item, run) draws the case.
// Case shape: { id, title, origin: 'requirements' | 'strategy', tag, derivationTrace, inputExample, description, testCriteria }
export default function EdgeCasesPanel({ groups, tags, build, renderVisual, strategyLabel = 'the strategy' }) {
  const all = useMemo(() => [...groups.requirements, ...groups.strategy], [groups]);
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(all[0]?.id);
  const [visited, setVisited] = useState(() => new Set());
  const active = all.find(item => item.id === activeId) ?? all[0];
  const counts = Object.fromEntries(tags.map(tag => [tag, all.filter(item => item.tag === tag).length]));
  const matches = item => filter === 'All' || item.tag === filter;
  const run = useMemo(() => (active ? build(active.inputExample) : null), [active, build]);
  const choose = id => { setActiveId(id); setVisited(previous => new Set(previous).add(id)); };

  const pill = item => <button key={item.id} type="button" className="ec-pill" data-active={item.id === active?.id}
    data-dim={!matches(item)} aria-pressed={item.id === active?.id} onClick={() => choose(item.id)}>
    {visited.has(item.id) && item.id !== active?.id && <span className="ec-pill__seen" aria-label="Already stepped through">✓</span>}
    <span className="ec-pill__title">{item.title}</span>
    <span className={`ec-tag ec-tag--${item.tag.toLowerCase()}`}>{item.tag}</span>
  </button>;

  return <div className="ec">
    <div className="ec-head">
      <div className="ec-head__title"><strong>Check the edge cases</strong></div>
      <div className="ec-filters" role="group" aria-label="Filter by pattern">
        {['All', ...tags].map(tag => <button key={tag} type="button" className="ec-filter" aria-pressed={filter === tag} data-active={filter === tag}
          onClick={() => setFilter(tag)}>{tag} ({tag === 'All' ? all.length : counts[tag]})</button>)}
      </div>
    </div>

    <div className="ec-columns">
      <section className="ec-col" aria-label="From requirements">
        <h4>From requirements ({groups.requirements.length})</h4>
        <div className="ec-list">{groups.requirements.map(pill)}</div>
      </section>
      <section className="ec-col" aria-label="From the chosen strategy">
        <h4>From {strategyLabel} ({groups.strategy.length})</h4>
        <div className="ec-list">{groups.strategy.length
          ? groups.strategy.map(pill)
          : <p className="ec-empty">This approach adds no strategy-specific cases yet.</p>}</div>
      </section>
    </div>

    {active && run && <div className="ec-body">
      <article className="ec-explain" aria-live="polite">
        <div className="ec-trace">{active.origin === 'requirements' ? 'Requirement' : 'Strategy'} · {active.derivationTrace}</div>
        <h3>{active.title}</h3>
        <p className="ec-io">Input: <code>{active.inputExample}</code> · Expected: <code>{String(run.result)}</code></p>
        <p>{active.description}</p>
        <div className="ec-criteria"><strong>Test criteria</strong><p>{active.testCriteria}</p></div>
      </article>
      <div className="ec-visual">{renderVisual(active, run)}</div>
    </div>}
  </div>;
}
