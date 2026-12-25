export default function OverviewVisual() {
  return (
    <div className="ov-1051" role="img" aria-label="Heights in a lineup compared with the same heights sorted; positions that differ are flagged">
      <style>{`
        .ov-1051 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1051 .diff { animation: ov1051-d 3.8s ease-in-out infinite; }
        .ov-1051 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1051-d { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1051 .diff { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="6" y="34" fontSize="10" fill="var(--text-dim)">lineup</text><text x="6" y="82" fontSize="10" fill="var(--text-dim)">sorted</text>
        {[1, 3, 2, 4].map((v, i) => <g key={i} className={v !== [1, 2, 3, 4][i] ? 'diff' : ''}><rect x={50 + i * 56} y="18" width="44" height="26" rx="5" fill={v !== [1, 2, 3, 4][i] ? '#b45309' : 'var(--surface2)'} stroke="var(--border)" /><text x={72 + i * 56} y="36" textAnchor="middle" fontSize="12" fill={v !== [1, 2, 3, 4][i] ? '#fff' : 'var(--text)'}>{v}</text></g>)}
        {[1, 2, 3, 4].map((v, i) => <g key={'s' + i}><rect x={50 + i * 56} y="66" width="44" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={72 + i * 56} y="84" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <text x="140" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">amber = position differs</text>
      </svg>
      <p className="cap">Sort a copy of the heights and count the positions where the two lists disagree.</p>
    </div>
  );
}
