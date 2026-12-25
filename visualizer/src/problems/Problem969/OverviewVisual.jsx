export default function OverviewVisual() {
  return (
    <div className="ov-969" role="img" aria-label="A stack of pancakes; the largest unsorted one is flipped to the top, then flipped down into its final place">
      <style>{`
        .ov-969 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-969 .flip { animation: ov969-f 4.5s ease-in-out infinite; transform-origin: center; }
        .ov-969 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov969-f { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-24px); } }
        @media (prefers-reduced-motion: reduce) { .ov-969 .flip { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 1, 4, 2].map((v, i) => <g key={i} className={i === 2 ? 'flip' : ''}><rect x={20 + i * 56} y={84 - v * 8} width="48" height={v * 8} rx="4" fill="var(--primary)" opacity="0.8" /><text x={44 + i * 56} y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">{v}</text></g>)}
        <text x="140" y="20" textAnchor="middle" fontSize="11" fill="var(--text-dim)">flip prefixes to move the biggest to the bottom</text>
      </svg>
      <p className="cap">Each prefix flip brings a chosen value to the top; a second flip places it at the end of the unsorted part.</p>
    </div>
  );
}
