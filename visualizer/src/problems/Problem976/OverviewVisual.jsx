export default function OverviewVisual() {
  return (
    <div className="ov-976" role="img" aria-label="Sticks sorted from longest; three neighbours form a triangle when the two shorter sides together exceed the longest">
      <style>{`
        .ov-976 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-976 .ok { animation: ov976-ok 4s ease-in-out infinite; }
        .ov-976 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov976-ok { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-976 .ok { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[9, 7, 5, 3].map((v, i) => <g key={i}><rect x={14 + i * 64} y={80 - v * 5} width="48" height={v * 5} rx="4" fill="var(--surface2)" stroke="var(--border)" /><text x={38 + i * 64} y="92" textAnchor="middle" fontSize="10" fill="var(--text-dim)">{v}</text></g>)}
        <text className="ok" x="140" y="26" textAnchor="middle" fontSize="12" fill="var(--primary)">7 + 5 &gt; 9 ✓ triangle</text>
      </svg>
      <p className="cap">Sort sticks from longest; the first triple where the two shorter sides outweigh the longest gives the largest perimeter.</p>
    </div>
  );
}
