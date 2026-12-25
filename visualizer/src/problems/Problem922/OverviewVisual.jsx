export default function OverviewVisual() {
  return (
    <div className="ov-922" role="img" aria-label="Even and odd index slots; a pointer on each parity jumps to the next wrong-parity value and they swap">
      <style>{`
        .ov-922 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-922 .even { animation: ov922-e 4s steps(3, end) infinite; }
        .ov-922 .odd { animation: ov922-o 4s steps(3, end) infinite; }
        .ov-922 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov922-e { 0% { transform: translateX(0); } 100% { transform: translateX(160px); } }
        @keyframes ov922-o { 0% { transform: translateX(0); } 100% { transform: translateX(160px); } }
        @media (prefers-reduced-motion: reduce) { .ov-922 .even, .ov-922 .odd { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[4, 2, 5, 7].map((v, i) => (
          <g key={i}>
            <rect x={14 + i * 60} y="40" width="48" height="28" rx="5" fill="var(--surface2)" stroke="var(--border)" />
            <text x={38 + i * 60} y="59" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>
            <text x={38 + i * 60} y="86" textAnchor="middle" fontSize="9" fill="var(--text-dim)">{i}</text>
          </g>
        ))}
        <polygon className="even" points="36,24 44,14 28,14" fill="var(--primary)" />
        <polygon className="odd" points="84,24 92,14 76,14" fill="#b45309" />
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">even values belong on even indices</text>
      </svg>
      <p className="cap">Scan the even and odd index slots, each moving in steps of two, and swap whenever a wrong-parity value shows up.</p>
    </div>
  );
}
