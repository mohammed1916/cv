export default function OverviewVisual() {
  return (
    <div className="ov-990" role="img" aria-label="Equality equations merge variables into groups; each inequality is then checked against the groups">
      <style>{`
        .ov-990 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-990 .merge { animation: ov990-m 4s ease-in-out infinite; }
        .ov-990 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov990-m { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-990 .merge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="26" fontSize="12" fill="var(--text)">a == b, b == c</text>
        <rect className="merge" x="14" y="36" width="110" height="24" rx="6" fill="var(--primary)" opacity="0.7" />
        <text x="70" y="52" textAnchor="middle" fontSize="11" fill="#fff">group {'{a, b, c}'}</text>
        <text x="150" y="52" fontSize="12" fill="#b45309">a != c  ✗</text>
        <text x="14" y="86" fontSize="11" fill="var(--text-dim)">a contradiction: an inequality inside one group</text>
      </svg>
      <p className="cap">Union-find merges equal variables; any inequality whose two sides share a group makes the set unsatisfiable.</p>
    </div>
  );
}
