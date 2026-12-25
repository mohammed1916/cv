export default function OverviewVisual() {
  return (
    <div className="ov1350" role="img" aria-label="Student rows are checked against a department table; rows with no matching department are listed">
      <style>{`
        .ov1350 svg { width: 100%; max-width: 380px; height: auto; display: block; margin: 0 auto; }
        .ov1350 .tbl { fill: var(--surface2); stroke: var(--border); }
        .ov1350 .bad { fill: var(--primary); animation: ov1350-bad 4s ease-in-out infinite; }
        .ov1350 text { fill: var(--text); font-size: 10px; dominant-baseline: middle; }
        .ov1350 .cap { fill: var(--text-dim); font-size: 10px; }
        @keyframes ov1350-bad { 0%,100% { opacity: .25; } 50% { opacity: .9; } }
        @media (prefers-reduced-motion: reduce) { .ov1350 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 320 130">
        <rect className="tbl" x="12" y="14" width="140" height="100" rx="6" /><text x="22" y="30">departments</text>
        <rect className="tbl" x="168" y="14" width="140" height="100" rx="6" /><text x="178" y="30">students</text>
        {[0,1,2].map(i => <rect key={i} className={i===1?'bad':'tbl'} x="178" y={44+i*24} width="120" height="18" rx="4" />)}
        <text className="cap" x="12" y="124">Students whose department is missing from the list are reported.</text>
      </svg>
    </div>
  )
}
