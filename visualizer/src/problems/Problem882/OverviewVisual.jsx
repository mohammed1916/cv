export default function OverviewVisual() {
  return (
    <div className="ov-882" role="img" aria-label="A graph whose edges are split into subdivided dots, and the dots reachable within the move budget light up">
      <style>{`
        .ov-882 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-882 .dot { animation: ov882-reach 4s ease-in-out infinite; }
        .ov-882 .d2 { animation-delay: 0.6s; } .ov-882 .d3 { animation-delay: 1.2s; } .ov-882 .d4 { animation-delay: 1.8s; }
        .ov-882 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov882-reach { 0%, 100% { fill: var(--surface2); } 35%, 85% { fill: var(--primary); } }
        @media (prefers-reduced-motion: reduce) { .ov-882 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="30" y1="55" x2="130" y2="55" stroke="var(--border)" strokeWidth="2" />
        <line x1="130" y1="55" x2="250" y2="28" stroke="var(--border)" strokeWidth="2" />
        <circle cx="30" cy="55" r="11" fill="var(--primary)" />
        <circle cx="130" cy="55" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="250" cy="28" r="11" fill="var(--surface2)" stroke="var(--border)" />
        <circle className="dot" cx="70" cy="55" r="5" stroke="var(--border)" />
        <circle className="dot d2" cx="90" cy="55" r="5" stroke="var(--border)" />
        <circle className="dot d3" cx="180" cy="42" r="5" stroke="var(--border)" />
        <circle className="dot d4" cx="215" cy="35" r="5" stroke="var(--border)" />
        <text x="140" y="102" textAnchor="middle" fontSize="11" fill="var(--text-dim)">dots are new nodes on each subdivided edge</text>
      </svg>
      <p className="cap">Run shortest paths on the original nodes, then count how many subdivision dots each edge gives you.</p>
    </div>
  );
}
