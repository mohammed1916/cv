export default function OverviewVisual() {
  return (
    <div className="ov-898" role="img" aria-label="An array where the set of OR results ending at each index grows and changes only a few times">
      <style>{`
        .ov-898 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-898 .set { animation: ov898-set 5s ease-in-out infinite; }
        .ov-898 .s2 { animation-delay: 1.5s; } .ov-898 .s3 { animation-delay: 3s; }
        .ov-898 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov898-set { 0%, 15% { opacity: 0.2; } 30%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-898 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 2, 4, 2].map((v, i) => (
          <g key={i}>
            <rect x={14 + i * 60} y="10" width="40" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" />
            <text x={34 + i * 60} y="25" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text>
          </g>
        ))}
        <rect className="set" x="14" y="44" width="250" height="20" rx="5" fill="var(--primary)" opacity="0.6" />
        <rect className="set s2" x="14" y="72" width="130" height="20" rx="5" fill="#0f766e" opacity="0.6" />
        <rect className="set s3" x="14" y="96" width="60" height="16" rx="5" fill="#b45309" opacity="0.6" />
        <text x="270" y="60" textAnchor="end" fontSize="10" fill="var(--text-dim)"></text>
      </svg>
      <p className="cap">Only a few distinct OR values survive at each position, so keep that small set and extend it.</p>
    </div>
  );
}
