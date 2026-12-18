import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { ALL_PROBLEMS } from '../data/problemRoutes';
import { auth } from '../access/firebase';
import { createProgressStore, firebaseRemote } from '../quest/progressSync';

// Mastery quest: pick a pattern family, learn its sub-patterns (any depth) first,
// then work through its problems from the naive step to the refined one.
// Ticks are local-first (one bit each) and sync to the account in the background.
// The generated map (scripts/build-prerequisite-map.mjs) is loaded only when this page opens.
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
  const [store] = useState(() => createProgressStore());
  const [, setVersion] = useState(0);
  useEffect(() => store.subscribe(() => setVersion(v => v + 1)), [store]);
  // Signed in: pull the account copy once and merge. Signed out: local-only, nothing leaves the device.
  useEffect(() => {
    let live = true;
    const off = onAuthStateChanged(auth, async user => {
      if (!user) { store.attach(null); return; }
      const remote = await firebaseRemote(user.uid);
      if (!live) return;
      store.attach(remote);
      store.sync();
    });
    const flushOnHide = () => { if (document.visibilityState === 'hidden') store.flush(); };
    document.addEventListener('visibilitychange', flushOnHide);
    return () => { live = false; off(); document.removeEventListener('visibilitychange', flushOnHide); store.flush(); };
  }, [store]);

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

  const stepDone = s => store.has(s.problem, s.order);
  const toggle = s => store.set(s.problem, s.order, !stepDone(s));
  const familyProgress = (family) => {
    if (!index) return { done: 0, total: 0 };
    let done = 0, total = 0;
    for (const num of family.problems) for (const s of index.mastery.get(num) || []) { total++; if (store.has(s.problem, s.order)) done++; }
    return { done, total };
  };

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
      <ul className="mq-families">{shown.map(f => { const p = familyProgress(f); return <li key={f.id}><button onClick={() => setFamily(f)}>{f.name} <small>{f.problems.length} problems{p.total ? ` · ${p.done}/${p.total} steps` : ''}</small></button></li>; })}</ul>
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
            <label><input type="checkbox" checked={stepDone(s)} onChange={() => toggle(s)} /> <strong>{s.name}</strong></label>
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
