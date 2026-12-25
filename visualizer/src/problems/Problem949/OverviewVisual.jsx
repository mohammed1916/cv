export default function OverviewVisual() {
  return (
    <div className="ov-949" role="img" aria-label="Four digit tiles shuffle through orders until one forms the latest valid 24-hour time">
      <style>{`
        .ov-949 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-949 .t { animation: ov949-t 4s ease-in-out infinite; }
        .ov-949 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov949-t { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
        @media (prefers-reduced-motion: reduce) { .ov-949 .t { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['1', '9', '3', '4'].map((d, i) => <g key={i} className="t" style={{ animationDelay: i * 0.2 + 's' }}><rect x={20 + i * 52} y="26" width="40" height="40" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={40 + i * 52} y="53" textAnchor="middle" fontSize="18" fill="var(--text)">{d}</text></g>)}
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">try orders; keep the latest that reads as HH:MM under 24</text>
      </svg>
      <p className="cap">Only 24 orders exist. Test each arrangement and keep the largest valid time.</p>
    </div>
  );
}
