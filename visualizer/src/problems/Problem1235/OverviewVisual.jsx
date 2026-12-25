export default function OverviewVisual() {
  const jobs = [[1, 3, 5, 0], [2, 5, 6, 2], [4, 6, 5, 3]]
  return (
    <figure className="ov1235" aria-label="Choose non-overlapping jobs with the greatest total profit">
      <style>{`
        .ov1235 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1235 .tl { position: relative; height: 26px; }
        .ov1235 .job { position: absolute; top: 0; height: 24px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; display: grid; place-items: center; }
        .ov1235 .job.pick { border-color: var(--primary); color: var(--primary); animation: ov1235-glow 3.6s ease-in-out infinite; }
        .ov1235 .job.pick:nth-child(3) { animation-delay: .9s; }
        @keyframes ov1235-glow { 0%, 100% { opacity: .6 } 50% { opacity: 1 } }
        .ov1235 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1235 .job.pick { animation: none } }
      `}</style>
      <div className="tl">{jobs.map(([s, e, p], i) => (
        <span key={i} className={`job${i !== 1 ? ' pick' : ''}`} style={{ left: `${s * 9}%`, width: `${(e - s) * 9}%` }}>{p}</span>
      ))}</div>
      <div className="note">each job is a bar from start to end with a profit; overlapping bars cannot both be chosen</div>
    </figure>
  )
}
