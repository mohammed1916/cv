export default function OverviewVisual() {
  return (
    <div className="ov-1066" role="img" aria-label="Workers and bikes; a search tries bike assignments per worker, keeping the cheapest total of distinct bikes">
      <style>{`
        .ov-1066 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1066 .best { animation: ov1066-b 4s ease-in-out infinite; }
        .ov-1066 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1066-b { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1066 .best { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[0, 1, 2].map(r => [0, 1, 2].map(c => <rect key={r + '' + c} x={60 + c * 56} y={10 + r * 30} width="44" height="22" rx="4" fill={(r + c) % 3 === 0 ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />))}
        <text x="14" y="26" fontSize="10" fill="var(--text-dim)">worker</text>
        <text className="best" x="14" y="92" fontSize="11" fill="var(--primary)">best total so far: updated per mask</text>
        <text x="140" y="108" textAnchor="middle" fontSize="10" fill="var(--text-dim)">bitmask of used bikes</text>
      </svg>
      <p className="cap">Process workers in order; store the cheapest cost for each set of used bikes, and extend it.</p>
    </div>
  );
}
