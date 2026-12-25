export default function OverviewVisual() {
  return (
    <div className="ov-912" role="img" aria-label="An unsorted list is split in halves, each half sorted, and merged back by repeatedly taking the smaller front value">
      <style>{`
        .ov-912 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-912 .left { animation: ov912-l 4s ease-in-out infinite; }
        .ov-912 .right { animation: ov912-r 4s ease-in-out infinite; }
        .ov-912 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov912-l { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes ov912-r { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(10px); } }
        @media (prefers-reduced-motion: reduce) { .ov-912 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[5, 2, 4].map((v, i) => <g key={'l' + i} className="left"><rect x={14 + i * 36} y="18" width="30" height="24" rx="4" fill="var(--surface2)" stroke="var(--border)" /><text x={29 + i * 36} y="35" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text></g>)}
        {[6, 1, 3].map((v, i) => <g key={'r' + i} className="right"><rect x={150 + i * 36} y="66" width="30" height="24" rx="4" fill="var(--surface2)" stroke="var(--border)" /><text x={165 + i * 36} y="83" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text></g>)}
        <text x="140" y="106" textAnchor="middle" fontSize="10" fill="var(--text-dim)">sort each half, then merge by smaller front</text>
      </svg>
      <p className="cap">Split the range, sort each half, and merge them by repeatedly taking the smaller front element.</p>
    </div>
  );
}
