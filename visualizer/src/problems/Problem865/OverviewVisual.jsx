export default function OverviewVisual() {
  return (
    <div className="ov-865" role="img" aria-label="A tree where the deepest leaves glow and the smallest subtree containing all of them is outlined">
      <style>{`
        .ov-865 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-865 .deep { animation: ov865-glow 2.8s ease-in-out infinite; }
        .ov-865 .d2 { animation-delay: 0.4s; }
        .ov-865 .box { animation: ov865-box 2.8s ease-in-out infinite; }
        .ov-865 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov865-glow { 0%, 100% { fill: var(--surface2); } 50% { fill: var(--primary); } }
        @keyframes ov865-box { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-865 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 130" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        <line x1="120" y1="22" x2="70" y2="55" stroke="var(--border)" strokeWidth="2" />
        <line x1="120" y1="22" x2="170" y2="55" stroke="var(--border)" strokeWidth="2" />
        <line x1="70" y1="55" x2="45" y2="100" stroke="var(--border)" strokeWidth="2" />
        <line x1="70" y1="55" x2="95" y2="100" stroke="var(--border)" strokeWidth="2" />
        <line x1="170" y1="55" x2="195" y2="100" stroke="var(--border)" strokeWidth="2" />
        <rect className="box" x="32" y="44" width="76" height="72" rx="12" fill="none" stroke="#b45309" strokeWidth="2" strokeDasharray="4 3" />
        <circle cx="120" cy="22" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="70" cy="55" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="170" cy="55" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle className="deep" cx="45" cy="100" r="11" stroke="var(--border)" />
        <circle className="deep d2" cx="95" cy="100" r="11" stroke="var(--border)" />
        <circle cx="195" cy="100" r="11" fill="var(--surface2)" stroke="var(--border)" />
      </svg>
      <p className="cap">Each subtree reports its depth. The answer is the highest node where the deepest leaves split.</p>
    </div>
  );
}
