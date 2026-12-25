export default function OverviewVisual() {
  return (
    <div className="ov-881" role="img" aria-label="Sorted people on a line: the heaviest and lightest meet from the two ends and share a boat when the limit allows">
      <style>{`
        .ov-881 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-881 .left { animation: ov881-l 4s ease-in-out infinite; }
        .ov-881 .right { animation: ov881-r 4s ease-in-out infinite; }
        .ov-881 .boat { animation: ov881-boat 4s ease-in-out infinite; }
        .ov-881 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov881-l { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @keyframes ov881-r { 0% { transform: translateX(0); } 100% { transform: translateX(-120px); } }
        @keyframes ov881-boat { 0%, 60% { opacity: 0; } 80%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-881 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[40, 55, 70, 85, 90, 120].map((w, i) => <rect key={i} x={20 + i * 40} y="60" width="26" height={w / 4} rx="4" fill="var(--surface2)" stroke="var(--border)" />)}
        <circle className="left" cx="30" cy="24" r="10" fill="var(--primary)" />
        <circle className="right" cx="230" cy="24" r="10" fill="#b45309" />
        <rect className="boat" x="60" y="18" width="150" height="10" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">two ends meet; each boat carries at most two</text>
      </svg>
      <p className="cap">Pair the heaviest person with the lightest if they fit together; otherwise the heaviest sails alone.</p>
    </div>
  );
}
