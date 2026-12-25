export default function OverviewVisual() {
  return (
    <div className="ov-1041" role="img" aria-label="A robot's moves trace a path; after each full repeat, its heading and position reveal whether it loops back to start">
      <style>{`
        .ov-1041 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1041 .bot { animation: ov1041-b 5s steps(4, end) infinite; }
        .ov-1041 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1041-b { 0% { transform: translate(0, 0) rotate(0deg); } 50% { transform: translate(40px, 0) rotate(90deg); } 100% { transform: translate(40px, 40px) rotate(180deg); } }
        @media (prefers-reduced-motion: reduce) { .ov-1041 .bot { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <circle cx="60" cy="60" r="8" fill="var(--surface2)" stroke="var(--border)" />
        <g className="bot"><polygon points="120,50 128,64 112,64" fill="var(--primary)" transform="translate(-60,-10)" /></g>
        <text x="120" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">after four repeats, does it return to start?</text>
      </svg>
      <p className="cap">Simulate one pass of the program; if it ends facing a different direction, it loops within four passes.</p>
    </div>
  );
}
