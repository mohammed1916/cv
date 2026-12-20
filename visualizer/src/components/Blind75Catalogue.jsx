import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth, firebaseApp } from '../access/firebase';
import { isFreeProblem } from '../access/policy';
import { ALL_PROBLEMS, PROBLEM_CATALOG_READY_EVENT, isFullCatalogLoaded } from '../data/problemRoutes.js';
import { useLearningModules } from '../data/learningModules';
import { usePrerequisitesEnabled } from '../config/featureFlags.js';
import PatternPicker from './shared/PatternPicker';
import RangeNavigator from './RangeNavigator';
import './Blind75Catalogue.css';

const DIFFICULTIES = ['All', 'Easy', 'Medium', 'Hard'];
// Cards render in windows: the first PAGE_FIRST at once, then STEP_MORE each time the bottom sentinel scrolls into view.
const PAGE_FIRST = 12;
const STEP_MORE = 48;

// Solved state comes from the same store the My progress page reads: users/{uid}/progress/guided, where
// problems[number].done marks a finished lesson. Signed-out users see zero solved. Nothing is kept in localStorage.
function useSolvedNumbers() {
  const [uid, setUid] = useState(undefined);
  const [solved, setSolved] = useState(() => new Set());
  useEffect(() => onAuthStateChanged(auth, next => setUid(next?.uid || null)), []);
  useEffect(() => {
    if (!uid) { setSolved(new Set()); return undefined; }
    let live = true;
    // Firestore loads only when a signed-in user opens the catalogue, not with the app's startup code.
    import('firebase/firestore')
      .then(({ doc, getDoc, getFirestore }) => getDoc(doc(getFirestore(firebaseApp), 'users', uid, 'progress', 'guided')))
      .then(snap => {
        if (!live) return;
        const entries = snap.exists() ? snap.data()?.problems || {} : {};
        setSolved(new Set(Object.keys(entries).filter(number => entries[number]?.done === true)));
      })
      .catch(() => { if (live) setSolved(new Set()); });
    return () => { live = false; };
  }, [uid]);
  return solved;
}

// The sidebar uses the prerequisite topics (the learning map). A problem belongs to every concept on the path of each of
// its direct concepts, so it can be selected by its top-level topic or by any subtopic on that path.
function topicsOf(number, lm) {
  const ids = new Set();
  for (const id of lm.graph.getLearningIndex(ALL_PROBLEMS).byProblem[String(number)]?.directConcepts ?? []) {
    for (const step of lm.taxonomy.conceptPath(id)) ids.add(step);
  }
  return [...ids];
}

// Topics too broad to name one problem type (a design category, a catch-all simulation, a game theory umbrella) are left
// out of the picker; their concrete problems sit under the specific topics and subtopics.
const VAGUE_TOPICS = new Set(['data-design', 'simulation', 'games']);

// The one catalogue UI for every track (LeetCode, Blind 75, NeetCode 150). A track is only the list it is given.
export default function Blind75Catalogue({ title = 'Problem catalogue', items, pro, onClose, onSelect })  {
  const solvedNumbers = useSolvedNumbers();
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [unsolvedOnly, setUnsolvedOnly] = useState(false);
  const [topic, setTopic] = useState('All');

  // The grid scrolls inside its wrapper; the range navigator reads that scroll position.
  const [scroller, setScroller] = useState(null);
  const gridRef = useRef(null);
  const [gridColumns, setGridColumns] = useState(1);
  const [firstVisible, setFirstVisible] = useState(0);

  const total = items.length;
  const solvedCount = useMemo(
    () => items.filter(p => solvedNumbers.has(String(p.number))).length,
    [items, solvedNumbers],
  );
  const percent = total ? Math.round((solvedCount / total) * 100) : 0;

  // The full catalogue is merged in the background; until then the list shows what is already loaded.
  const [catalogReady, setCatalogReady] = useState(isFullCatalogLoaded);
  useEffect(() => {
    const onReady = () => setCatalogReady(true);
    window.addEventListener(PROBLEM_CATALOG_READY_EVENT, onReady);
    return () => window.removeEventListener(PROBLEM_CATALOG_READY_EVENT, onReady);
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^#/, '');
    return items.filter(p => {
      const solved = solvedNumbers.has(String(p.number));
      if (unsolvedOnly && solved) return false;
      if (difficulty !== 'All' && p.difficulty !== difficulty) return false;
      if (topic !== 'All' && !topicsOf(p.number).includes(topic)) return false;
      if (!q) return true;
      return p.title.toLowerCase().includes(q)
        || String(p.number).includes(q)
        || (p.tags || []).some(tag => tag.toLowerCase().includes(q));
    });
  }, [items, query, difficulty, unsolvedOnly, solvedNumbers, topic]);

  // Render a window of cards; grow it when the bottom sentinel scrolls into view, and start over when filters change.
  // The window remembers the filters and item list it was grown for; a different filter or list starts it over.
  const filterKey = `${query}|${difficulty}|${unsolvedOnly}|${topic}`;
  const [windowState, setWindowState] = useState({ key: filterKey, items, count: PAGE_FIRST });
  const shownCount = windowState.key === filterKey && windowState.items === items ? windowState.count : PAGE_FIRST;
  const shown = useMemo(() => visible.slice(0, shownCount), [visible, shownCount]);
  const moreRef = useRef(null);
  useEffect(() => {
    const node = moreRef.current;
    if (!node || !scroller) return undefined;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(e => e.isIntersecting)) {
        setWindowState({ key: filterKey, items, count: shownCount + STEP_MORE });
      }
    }, { root: scroller, rootMargin: '240px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown.length, visible.length, scroller, filterKey, items, shownCount]);

  // Column count and first visible card come from the rendered grid, so the
  // navigator follows whatever breakpoint the CSS applies.
  const measureGrid = useCallback(() => {
    const grid = gridRef.current;
    if (!grid || !scroller) return;
    const cols = getComputedStyle(grid).gridTemplateColumns.split(' ').filter(Boolean).length;
    const top = scroller.getBoundingClientRect().top;
    const cards = grid.children;
    let first = 0;
    for (let i = 0; i < cards.length; i += 1) {
      if (cards[i].getBoundingClientRect().bottom > top) { first = i; break; }
    }
    const columnCount = Math.max(1, cols);
    setGridColumns(columnCount);
    setFirstVisible(Math.floor(first / columnCount) * columnCount);
  }, [scroller]);

  useEffect(() => {
    if (!scroller) return undefined;
    let frame = null;
    const schedule = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => { frame = null; measureGrid(); });
    };
    schedule();
    scroller.addEventListener('scroll', schedule, { passive: true });
    const observer = new ResizeObserver(schedule);
    observer.observe(scroller);
    if (gridRef.current) observer.observe(gridRef.current);
    window.addEventListener('resize', schedule);
    return () => {
      scroller.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer.disconnect();
      if (frame !== null) cancelAnimationFrame(frame);
    };
  }, [scroller, measureGrid, visible.length]);

  // RangeNavigator asks for a row; scroll the first card of that row into the wrapper's top.
  const gridScroller = useMemo(() => ({
    scrollToIndex(row) {
      const grid = gridRef.current;
      if (!grid || !scroller) return;
      const card = grid.children[row * gridColumns];
      if (!card) return;
      const delta = card.getBoundingClientRect().top - scroller.getBoundingClientRect().top;
      scroller.scrollTo({ top: scroller.scrollTop + delta, behavior: 'auto' });
    },
  }), [scroller, gridColumns]);

  // Groups for the picker: each top-level topic with its count, and beneath it the direct subtopics that have problems
  // in this list. Counts come from the same list as the All Patterns count.
  const prerequisitesOn = usePrerequisitesEnabled();
  const { modules: lm, error: learningError, retry: retryLearning } = useLearningModules(prerequisitesOn);
  const topicGroups = useMemo(() => {
    if (!lm) return [];
    const countOf = new Map();
    for (const p of items) for (const id of topicsOf(p.number, lm)) countOf.set(id, (countOf.get(id) || 0) + 1);
    return lm.taxonomy.LEARNING_TOPICS
      .filter(t => !VAGUE_TOPICS.has(t.id) && countOf.get(t.id))
      .map(t => ({
        id: t.id,
        title: t.title,
        count: countOf.get(t.id),
        children: lm.taxonomy.LEARNING_CONCEPTS
          .filter(c => c.parent === t.id && countOf.get(c.id))
          .map(c => ({ id: c.id, title: c.title, count: countOf.get(c.id) })),
      }));
  }, [items, lm]);

  // If the list changes (another track) and the selected topic is no longer offered, fall back to All Patterns.
  const offeredTopics = useMemo(
    () => new Set(topicGroups.flatMap(g => [g.id, ...g.children.map(c => c.id)])),
    [topicGroups],
  );
  useEffect(() => {
    if (topic !== 'All' && !offeredTopics.has(topic)) setTopic('All');
  }, [topic, offeredTopics]);

  return (
    <div className="b75">
      <header className="b75-header">
        <div className="b75-header-main">
          <div className="b75-title-row">
            <h2 className="b75-title">{title}</h2>
            <span className="b75-solved-pill">{solvedCount} / {total} Solved ({percent}%)</span>
            {!catalogReady && <span className="b75-loading" role="status"><span className="b75-spinner" aria-hidden="true" /> Loading the full list…</span>}
            <div className="b75-progress" role="progressbar" aria-label="Solved problems" aria-valuemin={0} aria-valuemax={total} aria-valuenow={solvedCount}>
              <span style={{ width: `${percent}%` }} />
            </div>
          </div>
          <p className="b75-subtitle">Selected problems to build core algorithmic intuition step-by-step</p>
        </div>
        <button type="button" className="b75-close" onClick={onClose} aria-label={`Close `}>Esc / Close ×</button>
      </header>

      <div className="b75-toolbar">
        <label className="b75-search">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search by title, #number, or tag..." aria-label={`Search ${title} problems`} />
        </label>
        <div className="b75-difficulty" role="group" aria-label="Filter by difficulty">
          {DIFFICULTIES.map(level => (
            <button key={level} type="button" aria-pressed={difficulty === level}
              className={`b75-diff b75-diff--${level.toLowerCase()}${difficulty === level ? ' is-active' : ''}`}
              onClick={() => setDifficulty(level)}>{level}</button>
          ))}
        </div>
        <label className="b75-unsolved">
          <input type="checkbox" checked={unsolvedOnly} onChange={event => setUnsolvedOnly(event.target.checked)} />
          <span>Unsolved only</span>
        </label>
      </div>

      <div className="b75-body">
        {prerequisitesOn && (lm
          ? <PatternPicker allLabel="All Patterns" allCount={total} topics={topicGroups} selected={topic} onSelect={setTopic} />
          : learningError
            ? <button type="button" className="b75-more" onClick={retryLearning}>Topics failed to load. Retry</button>
            : <p className="b75-more">Loading topics…</p>)}

        <section className="b75-grid-wrap thin-scroll" aria-label={` problems`} ref={setScroller}>
          {visible.length ? (
            <div className="b75-grid" ref={gridRef}>
              {shown.map(p => {
                const solved = solvedNumbers.has(String(p.number));
                const free = isFreeProblem(p);
                const diffKey = String(p.difficulty).toLowerCase();
                return (
                  <button key={p.id ?? p.number} type="button" className="b75-card"
                    disabled={!p.implemented} onClick={() => onSelect(p)}
                    aria-label={`#${p.number} ${p.title}, ${p.difficulty}${solved ? ', solved' : ''}`}>
                    <div className="b75-card-top">
                      <div className="b75-card-meta">
                        <span className="b75-card-num">#{p.number}</span>
                        <span className={`b75-badge b75-badge--${diffKey}`}>{p.difficulty}</span>
                      </div>
                      {solved
                        ? <span className="b75-badge b75-badge--solved">
                          <svg aria-hidden="true" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
                          Solved
                        </span>
                        : !free && !pro ? <span className="b75-pro">Pro</span> : null}
                    </div>
                    <h3 className="b75-card-title">{p.title}</h3>
                    <div className="b75-card-foot">
                      <span className="b75-chip">{p.tags?.[0] || 'General'}</span>
                      {p.implemented && <span className="b75-arrow" aria-hidden="true">Interactive view →</span>}
                    </div>
                  </button>
                );
              })}
            </div>
          ) : (
            <p className="b75-empty">No problems match these filters.</p>
          )}
          {shown.length < visible.length && <div ref={moreRef} className="b75-more" aria-hidden="true"><span className="b75-spinner" /></div>}
        </section>
      </div>

      {scroller && visible.length > 0 && (
        <RangeNavigator
          scrollElement={scroller}
          virtualizer={gridScroller}
          itemCount={visible.length}
          columns={gridColumns}
          visibleIndex={firstVisible}
          gridSelector=".b75-grid"
        />
      )}
    </div>
  );
}
