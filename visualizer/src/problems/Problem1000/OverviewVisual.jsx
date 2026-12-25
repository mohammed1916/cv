export default function OverviewVisual() {
  return (
    <div className="ov-1000" role="img" aria-label="A row of stone piles; each merge joins exactly k neighbouring piles, paying their combined size, shown as a shrinking row">
      <style>{`
        .ov-1000 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1000 .merge { animation: ov1000-m 4.5s ease-in-out infinite; }
        .ov-1000 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1000-m { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1000 .merge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 5, 2, 4, 6].map((v, i) => <g key={i}><rect className="merge" style={{ animationDelay: i * 0.2 + 's' }} x={14 + i * 52} y={60 - v * 4} width="42" height={v * 4} rx="4" fill="var(--primary)" opacity="0.8" /><text x={35 + i * 52} y="78" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{v}</text></g>)}
        <text x="140" y="94" textAnchor="middle" fontSize="11" fill="var(--text-dim)">merge k adjacent piles at a time</text>
      </svg>
      <p className="cap">An interval table records the cheapest cost to merge each contiguous range into piles of count one.</p>
    </div>
  );
}
