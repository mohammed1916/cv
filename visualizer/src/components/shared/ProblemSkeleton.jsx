import { useEffect, useState } from 'react';
import './ProblemSkeleton.css';

// Shown in the problem's visual area while its visualizer chunk loads: the problem's own title and a placeholder
// shape, so the page reads as loading the problem rather than as a blank splash. After a while it says so and
// offers a reload, in case the download is stuck.
export default function ProblemSkeleton({ title = '', slowAfter = 8000 }) {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setSlow(true), slowAfter);
    return () => window.clearTimeout(timer);
  }, [slowAfter]);
  return <div className="problem-skeleton" role="status" aria-live="polite">
    <p className="problem-skeleton__label">Loading {title ? `${title} ` : 'this problem '}visualizer…</p>
    <div className="problem-skeleton__frame" aria-hidden="true">
      <span className="problem-skeleton__bar problem-skeleton__bar--wide" />
      <span className="problem-skeleton__bar" />
      <span className="problem-skeleton__grid" />
    </div>
    {slow && <p className="problem-skeleton__slow">Still loading. Check your connection, or <button type="button" onClick={() => window.location.reload()}>reload the page</button>.</p>}
  </div>;
}
