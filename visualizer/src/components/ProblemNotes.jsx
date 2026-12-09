import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { StoryGuideContext } from './shared/StoryGuideContext';
import './ProblemNotes.css';

// One "Problem" section per page. A visualizer publishes its goal, question and approaches; every page shows them
// in the same place, with the statement link. Pages with nothing published fall back to the catalogue description.
const NotesContext = createContext(null);

export function ProblemNotesProvider({ problem, children }) {
  const [notes, setNotes] = useState(null);
  const publish = useCallback(value => setNotes(value), []);
  return <NotesContext.Provider value={{ notes, publish, problem }}>{children}</NotesContext.Provider>;
}

export function usePublishProblemNotes() {
  return useContext(NotesContext)?.publish ?? (() => {});
}

const isLeetCode = problem => !problem.tags?.some(tag => tag === 'Basics' || tag === 'Codeforces') && problem.slug !== 'query-batching';

// The same statement link as the Problem panel, for other views of the page (the guided Problem stage). Only a link: no statement text.
export function ProblemStatementLink() {
  const context = useContext(NotesContext);
  const problem = context?.problem;
  const notes = context?.notes ?? null;
  if (!problem) return null;
  // A visualizer's own url wins; otherwise LeetCode problems link by slug (most definitions don't set url).
  const url = notes?.url ?? (isLeetCode(problem) ? `https://leetcode.com/problems/${problem.slug}/` : null);
  if (!url) return null;
  return <p className="problem-notes__statement">
    <a className="problem-notes__statement-btn" href={url} target="_blank" rel="noreferrer">View original statement on LeetCode&nbsp;↗</a>
  </p>;
}

// In the page (panel=false) it steps aside when a visualizer hosts it as a dock panel; in a dock panel it always shows.
export default function ProblemNotes({ problem: problemProp, panel = false }) {
  const context = useContext(NotesContext);
  const problem = problemProp ?? context?.problem;
  const notes = context?.notes ?? null;
  const guide = useContext(StoryGuideContext);
  const edgeCases = guide?.edgeCases ?? [];
  if (!problem) return null;
  if (!panel && notes?.hosted) return null;
  const ref = useRef(null);
  const [more, setMore] = useState(false);
  const update = () => { const el = ref.current; if (el) setMore(el.scrollHeight - el.clientHeight - el.scrollTop > 6); };
  useEffect(() => {
    update();
    const el = ref.current;
    const observer = typeof ResizeObserver !== 'undefined' && el ? new ResizeObserver(update) : null;
    if (observer) observer.observe(el);
    return () => observer?.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [notes]);
  // A visualizer's own url wins; otherwise LeetCode problems link by slug (most definitions don't set url).
  const url = notes?.url ?? (isLeetCode(problem) ? `https://leetcode.com/problems/${problem.slug}/` : null);
  // No accordion and no repeated "Problem" heading: the Lumino panel already carries that title.
  return <div ref={ref} className="problem-notes" onScroll={update}>
    {url && <p className="problem-notes__statement">
      <a className="problem-notes__statement-btn" href={url} target="_blank" rel="noreferrer">View original statement on LeetCode&nbsp;↗</a>
    </p>}
    {notes?.goal && <section className="problem-notes__section" aria-label="Goal">
      <h3>Goal</h3>
      <p>{notes.goal.summary}</p>
      {notes.goalDiagram}
      <ul>{(notes.goal.requirement ?? []).map(item => <li key={item}>{item}</li>)}</ul>
      <p><strong>Worked example:</strong> {notes.goal.example}</p>
    </section>}
    {(notes?.question || notes?.approaches?.length) && <section className="problem-notes__section" aria-label="Question and approaches">
      <h3>Question and approaches</h3>
      {notes.question && <p>{notes.question}</p>}
      {notes.approaches?.length ? <ul className="problem-notes__approaches">
        {notes.approaches.map((row, index) => <li key={row.name} className="approach-card">
          {/* Accordion: the first approach starts open; the rest show their name until expanded. */}
          <details open={index === 0}>
            <summary className="approach-card__head">
              <span className="approach-card__text">
                <span className="approach-card__eyebrow">Approach {notes.approaches.length > 1 ? index + 1 : ''}</span>
                <span className="approach-card__name">{row.name}</span>
              </span>
              <span className="approach-card__chevron" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6" /></svg></span>
            </summary>
            <div className="approach-card__body">
              <dl className="approach-card__stats">
                <div className="approach-card__stat approach-card__stat--time"><dt><span aria-hidden="true">⏱</span> Time</dt><dd>{row.time}</dd></div>
                <div className="approach-card__stat approach-card__stat--space"><dt><span aria-hidden="true">💾</span> Space</dt><dd>{row.space}</dd></div>
              </dl>
              {row.intuition && <div className="approach-card__intuition"><h5>Intuition</h5><p>{row.intuition}</p></div>}
            </div>
          </details>
        </li>)}
      </ul> : null}
    </section>}
    {edgeCases.length > 0 && <section className="problem-notes__section" aria-label="Edge cases">
      <h3>Edge cases</h3>
      <ul>{edgeCases.map(item => <li key={item}>{item}</li>)}</ul>
    </section>}
    {notes?.story && <section className="problem-notes__section" aria-label="Story">
      <h3>Story</h3>
      {notes.story}
    </section>}
    {notes?.complexity ? <p>{notes.complexity}</p> : problem.description ? <p>{problem.description}</p> : null}
    {more && <div className="problem-notes__more" aria-hidden="true">↓ more below</div>}
  </div>;
}
