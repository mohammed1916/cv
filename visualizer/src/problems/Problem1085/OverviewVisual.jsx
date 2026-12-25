export default function OverviewVisual() {
  const nums = [7, 3, 2, 9]
  return (
    <figure className="ov1085" aria-label="Find the minimum, add its digits, then check the parity of that sum">
      <style>{`
        .ov1085 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1085 .row { display: flex; gap: 6px; align-items: center; }
        .ov1085 .n { width: 34px; height: 34px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1085 .min { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov1085-glow 3.2s ease-in-out infinite; }
        .ov1085 .badge { margin-left: 8px; padding: 4px 10px; border-radius: 999px; background: var(--primary); color: var(--surface2); font-weight: 700; }
        .ov1085 .arrow { color: var(--text-dim); }
        @keyframes ov1085-glow { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.12) } }
        .ov1085 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1085 .min { animation: none } }
      `}</style>
      <div className="row">{nums.map((n, i) => <span key={i} className={`n${n === 2 ? ' min' : ''}`}>{n}</span>)}</div>
      <div className="row"><span className="arrow">digits of 2 sum to</span><span className="n">2</span><span className="badge">even</span></div>
      <div className="note">pick the smallest value, sum its digits, report odd or even</div>
    </figure>
  )
}
