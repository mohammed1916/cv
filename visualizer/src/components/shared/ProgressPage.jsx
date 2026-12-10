import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc, getFirestore } from 'firebase/firestore';
import { auth, firebaseApp } from '../../access/firebase';
import { summarizeLessons } from './guidedProgress';
import './ProgressPage.css';

// My progress: every lesson the signed-in learner has started, across devices.
// Rendered as a full page (like the playground) with its own header, so no problem chrome shows through.
export default function ProgressPage({ problems, onBack, utilityControls = null, onSelect }) {
  const [uid, setUid] = useState(undefined);
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => onAuthStateChanged(auth, next => setUid(next?.uid || null)), []);
  useEffect(() => {
    if (!uid) return undefined;
    let live = true;
    // One read: the whole account's guided progress lives in users/{uid}/progress/guided.
    getDoc(doc(getFirestore(firebaseApp), 'users', uid, 'progress', 'guided'))
      .then(snap => {
        if (!live) return;
        setFailed(false);
        const entries = {};
        for (const [number, entry] of Object.entries(snap.exists() ? snap.data()?.problems || {} : {})) {
          entries[number] = { ...entry, updatedAtMs: entry?.updatedAt?.toMillis?.() || 0 };
        }
        setRows(summarizeLessons(entries, problems));
      })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [uid, problems]);
  const stats = useMemo(() => {
    if (!rows?.length) return null;
    return { started: rows.length, complete: rows.filter(row => row.complete).length };
  }, [rows]);
  const choose = row => {
    const problem = problems.find(item => item.slug === row.slug);
    if (problem) onSelect(problem);
  };
  return (
    <section className="progress-page" aria-label="My progress">
      <header className="progress-page-bar">
        <div className="progress-page-title">
          {onBack && (
            <button type="button" className="progress-page-back" onClick={onBack} aria-label="Back to problems">
              <span aria-hidden="true">&larr;</span>
              Problems
            </button>
          )}
          <div>
            <p className="progress-page-kicker">My progress</p>
            <h2>Your lessons</h2>
          </div>
        </div>
        {utilityControls && <div className="progress-page-utilities">{utilityControls}</div>}
      </header>
      <div className="progress-page-body">
        {stats && (
          <dl className="progress-stats">
            <div><dt>Started</dt><dd>{stats.started}</dd></div>
            <div><dt>Complete</dt><dd>{stats.complete}</dd></div>
          </dl>
        )}
        {uid === null && (
          <div className="progress-empty">
            <h3>Sign in to see your progress</h3>
            <p>Lessons you start are saved to your account and follow you across devices.</p>
          </div>
        )}
        {uid && failed && (
          <div className="progress-empty">
            <h3>Progress is unavailable</h3>
            <p>Could not load your progress right now. Try again in a moment.</p>
          </div>
        )}
        {uid && !failed && rows === null && <p className="progress-loading">Loading your progress…</p>}
        {uid && rows && rows.length === 0 && (
          <div className="progress-empty">
            <h3>No lessons started yet</h3>
            <p>Open any lesson and press play. It will appear here.</p>
          </div>
        )}
        {uid && rows && rows.length > 0 && (
          <ul className="progress-list">
            {rows.map(row => (
              <li key={row.number} className={`progress-row${row.complete ? ' is-complete' : ''}`}>
                <div className="progress-row-main">
                  <div className="progress-row-head">
                    <span className="progress-row-number">#{row.number}</span>
                    <span className="progress-row-title">{row.title}</span>
                  </div>
                  <div className="progress-row-meta">
                    <span className={`progress-stage${row.stage ? '' : ' is-muted'}`}>{row.stage ? `Stage: ${row.stage}` : 'Not started'}</span>
                    {row.updatedAtMs > 0 && <span className="progress-updated">Updated {new Date(row.updatedAtMs).toLocaleDateString()}</span>}
                  </div>
                </div>
                <div className="progress-row-side">
                  <span className={`progress-row-status${row.complete ? ' is-complete' : ''}`}>{row.complete ? 'Complete' : 'In progress'}</span>
                  <button type="button" className="progress-row-action" onClick={() => choose(row)}>
                    {row.complete ? 'Review' : 'Continue'}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
