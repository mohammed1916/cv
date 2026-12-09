import { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { collection, getDocs, getFirestore } from 'firebase/firestore';
import { auth, firebaseApp } from '../../access/firebase';
import { summarizeLessons } from './guidedProgress';
import './ProgressPage.css';

// My progress: every lesson the signed-in learner has started, across devices.
export default function ProgressPage({ open, problems, onClose, onSelect }) {
  const [uid, setUid] = useState(undefined);
  const [rows, setRows] = useState(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => onAuthStateChanged(auth, next => setUid(next?.uid || null)), []);
  useEffect(() => {
    if (!open || !uid) return undefined;
    let live = true;
    getDocs(collection(getFirestore(firebaseApp), 'users', uid, 'guidedProgress'))
      .then(snap => {
        if (!live) return;
        setFailed(false);
        const docs = snap.docs.map(item => ({
          number: item.id,
          data: item.data(),
          updatedAtMs: item.data().updatedAt?.toMillis?.() || 0,
        }));
        setRows(summarizeLessons(docs, problems));
      })
      .catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [open, uid, problems]);
  const overall = useMemo(() => {
    if (!rows?.length) return 0;
    return Math.round(rows.reduce((sum, row) => sum + row.percent, 0) / rows.length);
  }, [rows]);
  if (!open) return null;
  const choose = row => {
    const problem = problems.find(item => item.slug === row.slug);
    if (problem) onSelect(problem);
  };
  return (
    <section className="progress-page" role="dialog" aria-modal="true" aria-label="My progress"
      onKeyDown={event => { if (event.key === 'Escape') onClose(); }}>
      <header className="progress-page-bar">
        <div>
          <p className="progress-page-kicker">MY PROGRESS</p>
          <h2>Your lessons</h2>
        </div>
        <button type="button" onClick={onClose} aria-label="Close my progress">Close ×</button>
      </header>
      <div className="progress-page-body">
        {uid === null && (
          <p className="progress-page-note">Sign in to see the lessons you have started. Progress is saved to your account and follows you across devices.</p>
        )}
        {uid && failed && (
          <p className="progress-page-note">Could not load your progress right now. Try again in a moment.</p>
        )}
        {uid && !failed && rows === null && <p className="progress-page-note">Loading your progress…</p>}
        {uid && rows && rows.length === 0 && (
          <p className="progress-page-note">No lessons started yet. Open any lesson and press play; it is saved here.</p>
        )}
        {uid && rows && rows.length > 0 && <>
          <p className="progress-page-summary">
            {rows.length} lesson{rows.length === 1 ? '' : 's'} started · {rows.filter(row => row.complete).length} complete · {overall}% average
          </p>
          <ul className="progress-page-list">
            {rows.map(row => (
              <li key={row.number} className="progress-row">
                <div className="progress-row-head">
                  <span className="progress-row-title">{row.number}. {row.title}</span>
                  <span className="progress-row-percent">{row.complete ? 'Complete' : `${row.percent}%`}</span>
                </div>
                <div className="progress-bar" role="progressbar" aria-label={`${row.title} progress`}
                  aria-valuemin={0} aria-valuemax={100} aria-valuenow={row.percent}>
                  <span style={{ width: `${row.percent}%` }} />
                </div>
                <div className="progress-row-meta">
                  <span>{row.stage ? `Stage: ${row.stage}` : 'Not started'}</span>
                  <span>{row.updatedAtMs ? `Updated ${new Date(row.updatedAtMs).toLocaleDateString()}` : ''}</span>
                  <button type="button" onClick={() => choose(row)}>{row.complete ? 'Review' : 'Continue'}</button>
                </div>
              </li>
            ))}
          </ul>
        </>}
      </div>
    </section>
  );
}
