export default function OverviewVisual() {
  return (
    <div className="ov-1027" role="img" aria-label="A sequence of values with a table of best chain lengths per difference, growing as each index links to earlier ones">
      <style>{`
        .ov-1027 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1027 .link { animation: ov1027-l 4.5s ease-in-out infinite; }
        .ov-1027 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1027-l { 0%, 100% { stroke-opacity: 0.2; } 50% { stroke-opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1027 .link { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 6, 9, 12].map((v, i) => <g key={i}><circle cx={30 + i * 70} cy="30" r="14" fill="var(--surface2)" stroke="var(--border)" /><text x={30 + i * 70} y="34" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text></g>)}
        <path className="link" d="M 44 30 Q 80 4 100 30" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <path className="link" d="M 100 30 Q 150 4 170 30" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="76" textAnchor="middle" fontSize="11" fill="var(--text-dim)">step 3: chain 3 → 6 → 9 → 12</text>
        <text x="140" y="98" textAnchor="middle" fontSize="11" fill="var(--text-dim)">best[index][difference] = longest chain ending there</text>
      </svg>
      <p className="cap">For each index and difference, store the longest chain ending there; extend from earlier indices with the matching difference.</p>
    </div>
  );
}
