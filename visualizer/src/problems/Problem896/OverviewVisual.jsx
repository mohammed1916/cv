export default function OverviewVisual() {
  return (
    <div className="ov-896" role="img" aria-label="An array with step arrows; two flags, rising and falling, switch off as the steps disagree">
      <style>{`
        .ov-896 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-896 .up { animation: ov896-up 4s ease-in-out infinite; }
        .ov-896 .down { animation: ov896-down 4s ease-in-out infinite; }
        .ov-896 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov896-up { 0%, 100% { opacity: 1; } 60%, 100% { opacity: 0.2; } }
        @keyframes ov896-down { 0%, 30% { opacity: 1; } 60%, 100% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-896 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 2, 5, 3].map((v, i) => <text key={i} x={24 + i * 50} y="40" textAnchor="middle" fontSize="13" fill="var(--text)">{v}</text>)}
        {['↑', '=', '↑', '↓'].map((a, i) => <text key={'a' + i} x={50 + i * 50} y="62" textAnchor="middle" fontSize="14" fill="var(--text-dim)">{a}</text>)}
        <text className="up" x="20" y="96" fontSize="11" fill="var(--primary)">rising flag</text>
        <text className="down" x="150" y="96" fontSize="11" fill="#b45309">falling flag</text>
      </svg>
      <p className="cap">Compare neighbours. The array is monotonic if one of the two flags survives every comparison.</p>
    </div>
  );
}
