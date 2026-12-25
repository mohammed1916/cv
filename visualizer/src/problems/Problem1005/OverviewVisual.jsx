export default function OverviewVisual() {
  return (
    <div className="ov-1005" role="img" aria-label="Sorted values; the most negative values flip sign first, and any leftover flips take the smallest value by parity">
      <style>{`
        .ov-1005 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1005 .flip { animation: ov1005-f 4s ease-in-out infinite; }
        .ov-1005 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1005-f { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1005 .flip { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[-5, -3, -1, 2, 4].map((v, i) => <g key={i} className={v < 0 ? 'flip' : ''} style={{ animationDelay: i * 0.1 + 's' }}><rect x={14 + i * 52} y={v < 0 ? 40 : 60} width="40" height={Math.abs(v) * 6} rx="4" fill={v < 0 ? '#b45309' : 'var(--primary)'} opacity="0.85" /><text x={34 + i * 52} y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{v}</text></g>)}
        <text x="140" y="20" textAnchor="middle" fontSize="11" fill="var(--text-dim)">amber bars flip sign first (most negative)</text>
      </svg>
      <p className="cap">Flip the most negative values first. Any leftover flips must hit the smallest absolute value, once per pair.</p>
    </div>
  );
}
