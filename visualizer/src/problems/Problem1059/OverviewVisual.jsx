export default function OverviewVisual() {
  return (
    <div className="ov-1059" role="img" aria-label="A directed graph from a source; every path must end at the destination, with no dead ends or cycles on the way">
      <style>{`
        .ov-1059 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1059 .path { stroke-dasharray: 120; animation: ov1059-p 4.5s linear infinite; }
        .ov-1059 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1059-p { 0% { stroke-dashoffset: 120; } 60%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-1059 .path { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="2"><line x1="40" y1="55" x2="110" y2="30" /><line x1="110" y1="30" x2="180" y2="55" /><line x1="40" y1="55" x2="110" y2="88" /></g>
        <path className="path" pathLength="120" d="M 40 55 L 110 30 L 180 55 L 240 55" fill="none" stroke="var(--primary)" strokeWidth="3" />
        <circle cx="40" cy="55" r="10" fill="var(--surface2)" stroke="var(--border)" /><circle cx="110" cy="30" r="9" fill="var(--surface2)" stroke="var(--border)" /><circle cx="180" cy="55" r="9" fill="var(--surface2)" stroke="var(--border)" />
        <circle cx="240" cy="55" r="10" fill="#0f766e" /><circle cx="110" cy="88" r="9" fill="#b45309" />
        <text x="140" y="106" textAnchor="middle" fontSize="10" fill="var(--text-dim)">amber dead end: invalid</text>
      </svg>
      <p className="cap">Check that every route ends at the destination: no cycles reachable, and no dead ends away from it.</p>
    </div>
  );
}
