import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { ALL_PROBLEMS } from '../data/problemRoutes';
import { auth } from '../access/firebase';
import { createProgressStore, firebaseRemote } from '../quest/progressSync';

// Mastery quest: pick a pattern group, then a family in it, learn its sub-patterns (any depth) first,
// then work through its problems from the naive step to the refined one.
// Ticks are local-first (one bit each) and sync to the account in the background.
//
// The data loads one level at a time (scripts/build-prerequisite-chunks.mjs):
//   hierarchy  -> methods, domains and groups (first screen)
//   group      -> the families in that group (when a group opens)
//   family     -> one family's pattern tree and problem ladders (when a family opens)
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const familyFile = id => `families/${id.slice('family:'.length)}.json`;
const NO_PAGES = [];

// Fetch each URL once; a failed fetch is forgotten so the next open retries it.
const jsonCache = new Map();
function useJson(url) {
  const [state, setState] = useState({ url: null, data: null, error: null });
  useEffect(() => {
    if (!url) return undefined;
    let live = true;
    if (!jsonCache.has(url)) {
      jsonCache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
        .catch(error => { jsonCache.delete(url); throw error; }));
    }
    jsonCache.get(url).then(data => { if (live) setState({ url, data, error: null }); },
      error => { if (live) setState({ url, data: null, error }); });
    return () => { live = false; };
  }, [url]);
  if (!url) return { data: null, error: null, loading: false };
  return state.url === url
    ? { data: state.data, error: state.error, loading: false }
    : { data: null, error: null, loading: true };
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

// Sub-patterns to any depth. A subnode's "also used in" list appears when it is opened.
function PatternTree({ id, index, depth = 0, onFamily }) {
  const node = index.nodes.get(id);
  const kids = (index.children.get(id) || []).filter(k => index.nodes.get(k)?.kind !== 'mastery' && index.nodes.get(k)?.kind !== 'problem');
  return <li className="mq-tree-item" data-depth={depth}>
    <details open={depth < 2}>
      <summary><strong>{node.name}</strong>{kids.length ? <small> · {kids.length} deeper</small> : null}</summary>
      <p>{node.text}</p>
      {node.alsoIn?.length > 0 && <div className="mq-also">
        <small>Also used in:</small>
        <ul>{node.alsoIn.map(f => <li key={f.id}><button onClick={() => onFamily({ id: f.id, name: f.name, file: familyFile(f.id) })}>{f.name}</button></li>)}</ul>
      </div>}
      {kids.length > 0 && <ul className="mq-tree">{kids.map(k => <PatternTree key={k} id={k} index={index} depth={depth + 1} onFamily={onFamily} />)}</ul>}
    </details>
  </li>;
}

export default function MasteryQuest({ onSelect, onBack, utilityControls = null }) {
  const hier = useJson('/prerequisites/hierarchy.json');
  const [query, setQuery] = useState('');
  const [group, setGroup] = useState(null);          // a group summary from the hierarchy
  const groupChunk = useJson(group ? `/prerequisites/groups/${group.id}.json` : null);
  const [famRef, setFamRef] = useState(null);        // { id, name, file }
  const famChunk = useJson(famRef ? `/prerequisites/${famRef.file}` : null);
  const family = famChunk.data?.families?.[0] ?? null; // { id, name, problems, root }
  // Problem pages (ladders and similar links) load after the head, first page at once, the rest in the background.
  const famId = famChunk.data?.family ?? null;
  const [pageState, setPageState] = useState({ fam: null, list: [] });
  const pageList = pageState.fam === famId ? pageState.list : NO_PAGES;
  useEffect(() => {
    if (!famChunk.data || !famRef) return undefined;
    const base = `/prerequisites/${famRef.file.replace(/\.json$/, '')}`;
    const total = famChunk.data.pages ?? 0;
    let live = true;
    (async () => {
      for (let k = 0; k < total && live; k++) {
        const page = await fetch(`${base}/p${k}.json`).then(r => (r.ok ? r.json() : null)).catch(() => null);
        if (!live) return;
        if (page) setPageState(s => ({ fam: famId, list: s.fam === famId ? [...s.list, page] : [page] }));
      }
    })();
    return () => { live = false; };
  }, [famChunk.data, famRef, famId]);
  const pagesDone = !!famChunk.data && pageList.length >= (famChunk.data.pages ?? 0);
  const index = useMemo(() => {
    if (!famChunk.data) return null;
    return buildIndex({
      nodes: [...famChunk.data.nodes, ...pageList.flatMap(p => p.nodes)],
      edges: [...famChunk.data.edges, ...pageList.flatMap(p => p.edges)],
    });
  }, [famChunk.data, pageList]);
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
  const groupNames = useMemo(() => new Map((hier.data?.groups ?? []).map(g => [g.id, g.name])), [hier.data]);
  const families = useMemo(() => (groupChunk.data?.families ?? []).filter(f => f.name.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 80), [groupChunk.data, query]);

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

  const openGroup = g => { setGroup(g); setFamRef(null); setQuery(''); };
  const closeGroup = () => { setGroup(null); setFamRef(null); setQuery(''); };
  const openFamily = ref => setFamRef(ref);

  const title = famRef ? famRef.name : group ? group.name : 'Choose a pattern group';

  return <main className="mq-page">
    <header className="mq-head">
      <button className="mq-back" onClick={onBack}>← Back</button>
      <div><span className="mq-eyebrow">Mastery quest</span><h1>{title}</h1></div>
      {utilityControls}
    </header>
    {hier.error && <p className="mq-status">Could not load the pattern hierarchy ({hier.error.message}).</p>}
    {hier.loading && <p className="mq-status">Loading the pattern hierarchy…</p>}

    {hier.data && !group && <section className="mq-picker">
      <p className="mq-note">{hier.data.stats.families} pattern families, grouped into {hier.data.stats.groups - 1} groups, {hier.data.stats.domains} domains and {hier.data.methods.length} methods. Open a group to see its families.</p>
      {hier.data.methods.map(m => <div key={m.id} className="mq-method">
        <h2>{m.name}</h2>
        {hier.data.domains.filter(d => d.method === m.id).map(d => <div key={d.id} className="mq-domain">
          <h3>{d.name} <small>{d.problems} problems</small></h3>
          <ul className="mq-families">{d.groups.map(gid => hier.data.groups.find(g => g.id === gid)).filter(Boolean).map(g => <li key={g.id}>
            <button onClick={() => openGroup(g)}>{g.name} <small>{g.familyCount} families · {g.problemCount} problems</small></button>
          </li>)}</ul>
        </div>)}
      </div>)}
    </section>}

    {hier.data && group && !famRef && <section className="mq-picker">
      <button className="mq-back" onClick={closeGroup}>← All groups</button>
      {group.related?.length > 0 && <p className="mq-note">Related groups: {group.related.map(r => <button key={r.group} onClick={() => openGroup(hier.data.groups.find(g => g.id === r.group))}>{groupNames.get(r.group)}</button>)}</p>}
      {groupChunk.loading && <p className="mq-status">Loading the families…</p>}
      {groupChunk.error && <p className="mq-status">Could not load this group ({groupChunk.error.message}).</p>}
      {groupChunk.data && <>
        <input type="search" placeholder="Search families in this group" value={query} onChange={e => setQuery(e.target.value)} aria-label="Search families in this group" />
        <p className="mq-note">{groupChunk.data.families.length} families. Pick one to start its quest.</p>
        <ul className="mq-families">{families.map(f => <li key={f.id}><button onClick={() => openFamily({ id: f.id, name: f.name, file: f.file })}>{f.name} <small>{f.problems.length} problems</small></button></li>)}</ul>
      </>}
    </section>}

    {famRef && <>
      <button className="mq-back" onClick={() => setFamRef(null)}>← {group?.name ?? 'Families'}</button>
      {famChunk.loading && <p className="mq-status">Loading this family…</p>}
      {famChunk.error && <p className="mq-status">Could not load this family ({famChunk.error.message}).</p>}
    </>}
    {famRef && selected && <>
      <section className="mq-step">
        <h2>1 · Learn the building blocks first</h2>
        <p className="mq-note">Deepest ideas come first; each sub-pattern is a prerequisite of the one above it.</p>
        {selected.root ? <ul className="mq-tree"><PatternTree id={selected.root} index={index} onFamily={openFamily} /></ul> : <p>No pattern node found for this family.</p>}
      </section>
      <section className="mq-step">
        <h2>2 · Work the problems, naive first</h2>
        <ol className="mq-quest">{selected.problems.map(p => <li key={p.num} className="mq-problem">
          <div className="mq-problem-head">
            <button onClick={() => { const real = problemByNumber.get(p.num); if (real) onSelect(real); }}>#{p.num} {p.title} ↗</button>
          </div>
          {p.ladder.length
            ? <ol className="mq-ladder">{p.ladder.map(s => <li key={s.id}>
              <label><input type="checkbox" checked={stepDone(s)} onChange={() => toggle(s)} /> <strong>{s.name}</strong></label>
              <p>{s.text}</p>
            </li>)}</ol>
            : <p className="mq-status">{pagesDone ? 'No steps recorded for this problem yet.' : 'Loading steps…'}</p>}
        </li>)}</ol>
      </section>
      {selected.links.length > 0 && <section className="mq-step">
        <h2>3 · Branch out</h2>
        <ul>{selected.links.map(([num, s]) => <li key={num}><button onClick={() => { const real = problemByNumber.get(num); if (real) onSelect(real); }}>#{num} {index.nodes.get(`problem:${num}`)?.title ?? ''}</button> <small>{s.type === 'variation_of' ? 'variation' : 'similar'}{s.note ? `: ${s.note}` : ''}</small></li>)}</ul>
      </section>}
    </>}
  </main>;
}
