export default function OverviewVisual() {
  return (
    <div className="ov-1035" role="img" aria-label="Two sequences with matching values joined by non-crossing lines; a table of prefix results grows as matches are added">
      <style>{`
        .ov-1035 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1035 .ln { stroke-dasharray: 80; animation: ov1035-l 4.5s linear infinite; }
        .ov-1035 .l2 { animation-delay: 1.4s; }
        .ov-1035 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1035-l { 0% { stroke-dashoffset: 80; } 40%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-1035 .ln { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 4, 2, 5].map((v, i) => <g key={i}><rect x={14 + i * 60} y="14" width="40" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" /><text x={34 + i * 60} y="29" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text></g>)}
        {[2, 1, 4, 5].map((v, i) => <g key={i}><rect x={14 + i * 60} y="72" width="40" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" /><text x={34 + i * 60} y="87" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text></g>)}
        <line className="ln" pathLength="80" x1="34" y1="36" x2="94" y2="72" stroke="var(--primary)" strokeWidth="2" />
        <line className="ln l2" pathLength="80" x1="154" y1="36" x2="214" y2="72" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="108" textAnchor="middle" fontSize="10" fill="var(--text-dim)">lines never cross; same as longest common subsequence</text>
      </svg>
      <p className="cap">Equal values can link if no earlier link crosses them. The best count is the longest common subsequence.</p>
    </div>
  );
}
