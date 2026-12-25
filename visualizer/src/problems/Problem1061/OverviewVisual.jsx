export default function OverviewVisual() {
  return (
    <div className="ov-1061" role="img" aria-label="Equivalent letter pairs merge into groups, and each letter is replaced by the smallest letter in its group">
      <style>{`
        .ov-1061 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1061 .merge { animation: ov1061-m 4s ease-in-out infinite; }
        .ov-1061 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1061-m { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1061 .merge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="28" fontSize="12" fill="var(--text)">pairs: e–o, o–d</text>
        <rect className="merge" x="14" y="40" width="140" height="28" rx="6" fill="var(--primary)" opacity="0.8" />
        <text x="84" y="58" textAnchor="middle" fontSize="12" fill="#fff">{'{d, e, o}'}</text>
        <text x="170" y="58" fontSize="12" fill="var(--text)">e, o → d</text>
        <text x="14" y="90" fontSize="11" fill="var(--text-dim)">the smallest letter in each group is the representative</text>
      </svg>
      <p className="cap">Union-find merges equal letters; each group keeps its alphabetically smallest member as root.</p>
    </div>
  );
}
