import { GoogleSignIn } from './AccessUI';
import './locked-page.css';

// Shown when a free visitor opens a Pro problem. Signed-in free accounts can spend one daily unlock here;
// the server decides whether today's unlock is still available, so the copy only states what it reports.
const POINTS = [
  { title: 'Guided story', text: 'Each step names the rule, the decision, and the change it causes.' },
  { title: 'Your own input', text: 'Edit the input and try your own cases while the visual updates.' },
  { title: 'Code in sync', text: 'The code and Python listings highlight the line behind every step.' },
];

export default function LockedProblemPage({ problem, access, onPlans, onBack }) {
  const signedIn = Boolean(access.user);
  const accent = problem.accent || '#6366f1';
  const difficulty = problem.difficulty || 'Pro';
  const account = access.account;
  const loaded = signedIn && Boolean(account);
  const canUnlock = loaded && account.dailyUnlockAvailable === true;
  const usedOn = loaded && account.dailyUnlockAvailable === false ? account.unlockedProblem : null;

  return (
    <section className="locked-page" style={{ '--locked-accent': accent }} aria-labelledby="locked-title">
      <div className="locked-hero">
        <div className="locked-badge" aria-hidden="true">
          <span className="locked-badge-number">#{problem.number}</span>
          <span className="locked-badge-pro">PRO</span>
        </div>
        <div className="locked-copy">
          <p className="locked-eyebrow">{difficulty} · Pro problem</p>
          <h1 id="locked-title">{problem.title}</h1>
          <p className="locked-lede">
            Watch the solution build one step at a time: the question, the reasoning, the approach,
            the code, and a walkthrough you control.
          </p>
          <div className="locked-actions">
            {!signedIn && <GoogleSignIn access={access} />}
            {canUnlock && (
              <button
                type="button"
                className="locked-primary"
                disabled={access.busy}
                onClick={() => access.unlockDaily(problem.number)}
              >
                Unlock #{problem.number} for today, free
              </button>
            )}
            <button type="button" className={canUnlock || !signedIn ? 'locked-secondary' : 'locked-primary'} onClick={onPlans}>
              {signedIn ? 'See Pro plans' : 'Compare plans'}
            </button>
          </div>
          <p className="locked-note">
            {!signedIn && 'Sign in to get free Pro for 30 days. Free accounts also unlock one Pro problem each day.'}
            {canUnlock && 'Free plan: one Pro problem unlocks per day, and the unlock resets at midnight UTC.'}
            {usedOn && `Today's free unlock is used on #${usedOn}. It resets at midnight UTC; Pro opens every problem.`}
            {signedIn && !loaded && 'Checking your account.'}
          </p>
          {access.error && <p className="locked-note" role="alert">{access.error}</p>}
        </div>
      </div>

      <ul className="locked-points" aria-label="What you get with Pro">
        {POINTS.map(point => (
          <li key={point.title} className="locked-point">
            <strong>{point.title}</strong>
            <span>{point.text}</span>
          </li>
        ))}
      </ul>

      <button type="button" className="locked-link" onClick={onBack}>← Back to problems</button>
    </section>
  );
}
