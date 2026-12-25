export default function OverviewVisual() {
  return (
    <div className="ov-1033" role="img" aria-label="Three stones on a line; the two gaps decide the fewest and most moves until the stones sit next to each other">
      <style>{`
        .ov-1033 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1033 .st { animation: ov1033-s 4s ease-in-out infinite; }
        .ov-1033 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1033-s { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(40px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1033 .st { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={14 + i * 32} y="60" width="26" height="6" rx="3" fill="var(--border)" />)}
        <circle cx="46" cy="40" r="11" fill="var(--primary)" /><circle className="st" cx="110" cy="40" r="11" fill="#b45309" /><circle cx="174" cy="40" r="11" fill="var(--primary)" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">gaps decide the minimum and the maximum moves</text>
      </svg>
      <p className="cap">Sort the three stones. The minimum comes from the smaller gap; the maximum fills all empty spots on the outside.</p>
    </div>
  );
}
