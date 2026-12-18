import { useEffect, useMemo, useState } from 'react';
import { ALL_PROBLEMS } from '../data/problemRoutes';

// Mastery quest: pick a pattern family, learn its sub-patterns (any depth) first,
// then work through its problems from the naive step to the refined one.
// The generated map (scripts/build-prerequisite-map.mjs) is loaded only when this page opens.
const STORAGE_KEY = 'mastery-quest-done';
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function useMap() {
  const [map, setMap] = useState(null);
  useEffect(() => {
    let live = true;
    import('../problemData/prerequisite-map.json').then(m => { if (live) setMap(m.default ?? m); });
    return () => { live = false; };
  }, []);
  return map;
}

function buildIndex(map) {
  const nodes = new Map(map.nodes.map(n => [n.id, n]));
  const children = new Map();
  const similar = new Map();
  for (const e of map.edges) {
    if (e.type === 'contains') {
      if (!children.has(e.from)) children.set(e.from, []);
      children.get(e.from).push(e.to);
    } else if (e.type === 'similar_to' || e.type === 'variation_of') {
      if (!similar.has(e.from)) similar.set(e.from, []);
      similar.get(e.from).push({ to: e.to, type: e.type, note: e.note });
    }
  }
  const mastery = new Map();
  for (const n of map.nodes) {
    if (n.kind !== 'mastery') continue;
    if (!mastery.has(n.problem)) mastery.set(n.problem, []);
    mastery.get(n.problem).push(n);
  }
  for (const list of mastery.values()) list.sort((a, b) => a.order - b.order);
  return { nodes, children, similar, mastery };
}

// Sub-patterns to any depth. Rendered recursively, so there is no level cap.
function PatternTree({ id, index, depth = 0 }) {
  const node = index.nodes.get(id);
  const kids = (index.children.get(id) || []).filter(k => index.nodes.get(k)?.kind !== 'mastery' && index.nodes.get(k)?.kind !== 'problem');
  return <li className="mq-tree-item" data-depth={depth}>
    <details open={depth < 2}>
      <summary><strong>{node.name}</strong>{kids.length ? <small> · {kids.length} deeper</small> : null}</summary>
      <p>{node.text}</p>
      {kids.length > 0 && <ul className="mq-tree">{kids.map(k => <PatternTree key={k} id={k} index={index} depth={depth + 1} />)}</ul>}
    </details>
  </li>;
}

export default function MasteryQuest({ onSelect, onBack, utilityControls = null }) {
  const map = useMap();
  const index = useMemo(() => (map ? buildIndex(map) : null), [map]);
  const [query, setQuery] = useState('');
  const [family, setFamily] = useState(null);
  const [done, setDone] = useState(() => {
    try { return new Set(JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')); } catch { return new Set(); }
  });
  useEffect(() => { localStorage.setItem(STORAGE_KEY, JSON.stringify([...done])); }, [done]);

  const problemByNumber = useMemo(() => new Map(ALL_PROBLEMS.map(p => [String(p.number), p])), []);
  const families = useMemo(() => (map ? map.families : []), [map]);
  const shown = useMemo(() => families.filter(f => f.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 60), [families, query]);

  const selected = useMemo(() => {
    if (!family || !index) return null;
    const key = family.id.slice('family:'.length);
    const root = [...index.nodes.values()].find(n => n.kind === 'pattern' && slug(n.name) === key);
    const problems = family.problems.map(num => ({ num, title: index.nodes.get(`problem:${num}`)?.title ?? `Problem ${num}`, ladder: index.mastery.get(num) || [] }));
    const links = new Map();
    for (const p of problems) for (const s of index.similar.get(`problem:${p.num}`) || []) {
      const target = s.to.replace('problem:', '');
      if (family.problems.includes(target)) continue;
      links.set(target, s);
    }
    return { root: root?.id, problems, links: [...links.entries()] };
  }, [family, index]);

  const toggle = id => setDone(prev => { const next = new Set(prev); next.has(id) ? next.delete(id) : next.add(id); return next; });

  return <main className="mq-page">
    <header className="mq-head">
      <button className="mq-back" onClick={onBack}>← Back</button>
      <div><span className="mq-eyebrow">Mastery quest</span><h1>{family ? family.name : 'Choose a pattern family'}</h1></div>
      {utilityControls}
    </header>
    {!map && <p className="mq-status">Loading the pattern map…</p>}
    {map && !family && <section className="mq-picker">
      <input type="search" placeholder="Search pattern families" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search pattern families" />
      <p className="mq-note">{families.length} families connect problems that share a pattern. Pick one to start its quest.</p>
      <ul className="mq-families">{shown.map(f => <li key={f.id}><button onClick={() => setFamily(f)}>{f.name} <small>{f.problems.length} problems</small></button></li>)}</ul>
    </section>}
    {map && family && selected && <>
      <button className="mq-back" onClick={() => setFamily(null)}>← All families</button>
      <section className="mq-step">
        <h2>1 · Learn the building blocks first</h2>
        <p className="mq-note">Deepest ideas come first; each sub-pattern is a prerequisite of the one above it.</p>
        {selected.root ? <ul className="mq-tree"><PatternTree id={selected.root} index={index} /></ul> : <p>No pattern node found for this family.</p>}
      </section>
      <section className="mq-step">
        <h2>2 · Work the problems, naive first</h2>
        <ol className="mq-quest">{selected.problems.map(p => <li key={p.num} className="mq-problem">
          <div className="mq-problem-head">
            <button onClick={() => { const real = problemByNumber.get(p.num); if (real) onSelect(real); }}>#{p.num} {p.title} ↗</button>
          </div>
          <ol className="mq-ladder">{p.ladder.map(s => <li key={s.id}>
            <label><input type="checkbox" checked={done.has(s.id)} onChange={() => toggle(s.id)} /> <strong>{s.name}</strong></label>
            <p>{s.text}</p>
          </li>)}</ol>
        </li>)}</ol>
      </section>
      {selected.links.length > 0 && <section className="mq-step">
        <h2>3 · Branch out</h2>
        <ul>{selected.links.map(([num, s]) => <li key={num}><button onClick={() => { const real = problemByNumber.get(num); if (real) onSelect(real); }}>#{num} {index.nodes.get(`problem:${num}`)?.title ?? ''}</button> <small>{s.type === 'variation_of' ? 'variation' : 'similar'}{s.note ? `: ${s.note}` : ''}</small></li>)}</ul>
      </section>}
    </>}
  </main>;
}
