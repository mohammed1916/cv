export default function OverviewVisual() {
  return (
    <div className="ov-1055" role="img" aria-label="The target is built from subsequences of the source; each piece walks the source once and takes letters greedily">
      <style>{`
        .ov-1055 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1055 .take { animation: ov1055-t 4.5s ease-in-out infinite; }
        .ov-1055 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1055-t { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1055 .take { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'abc'.split('').map((c, i) => <g key={i}><rect x={14 + i * 40} y="14" width="30" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={29 + i * 40} y="32" textAnchor="middle" fontSize="13" fill="var(--text)">{c}</text></g>)}
        {'abcabc'.split('').map((c, i) => <g key={'t' + i} className="take" style={{ animationDelay: i * 0.2 + 's' }}><rect x={14 + i * 42} y="70" width="32" height="26" rx="5" fill="var(--primary)" opacity="0.8" /><text x={30 + i * 42} y="88" textAnchor="middle" fontSize="12" fill="#fff">{c}</text></g>)}
        <text x="140" y="108" textAnchor="middle" fontSize="10" fill="var(--text-dim)">source (top) builds target (bottom)</text>
      </svg>
      <p className="cap">Each subsequence walks the source once, taking each target letter it reaches; count the subsequences needed.</p>
    </div>
  );
}
