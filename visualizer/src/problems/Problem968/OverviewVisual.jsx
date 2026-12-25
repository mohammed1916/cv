export default function OverviewVisual() {
  return (
    <div className="ov-968" role="img" aria-label="A tree where cameras placed on some nodes watch their parent, themselves and their children; the fewest cameras cover every node">
      <style>{`
        .ov-968 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-968 .cam { animation: ov968-c 3.5s ease-in-out infinite; }
        .ov-968 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov968-c { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-968 .cam { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <line x1="120" y1="20" x2="70" y2="60" stroke="var(--border)" strokeWidth="2" /><line x1="120" y1="20" x2="170" y2="60" stroke="var(--border)" strokeWidth="2" />
        <line x1="70" y1="60" x2="40" y2="100" stroke="var(--border)" strokeWidth="2" /><line x1="70" y1="60" x2="100" y2="100" stroke="var(--border)" strokeWidth="2" />
        <circle className="cam" cx="70" cy="60" r="13" fill="#b45309" />
        <circle cx="120" cy="20" r="11" fill="var(--surface2)" stroke="var(--border)" /><circle cx="170" cy="60" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="40" cy="100" r="10" fill="var(--surface2)" stroke="var(--border)" /><circle cx="100" cy="100" r="10" fill="var(--surface2)" stroke="var(--border)" />
        <text x="190" y="104" fontSize="10" fill="var(--text-dim)">amber = camera</text>
      </svg>
      <p className="cap">A camera watches its parent, itself and its children. Place cameras greedily from the bottom up.</p>
    </div>
  );
}
