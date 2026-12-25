export default function OverviewVisual() {
  return (
    <div className="ov-1023" role="img" aria-label="A query word and a pattern; a pointer walks both, matching letters while extra lowercase letters are skipped">
      <style>{`
        .ov-1023 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1023 .ptr { animation: ov1023-p 4.5s steps(5, end) infinite; }
        .ov-1023 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1023-p { 0% { transform: translateX(0); } 100% { transform: translateX(160px); } }
        @media (prefers-reduced-motion: reduce) { .ov-1023 .ptr { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'FooBarTest'.split('').map((c, i) => <text key={i} x={14 + i * 22} y="30" fontSize="13" fill={c === c.toUpperCase() ? 'var(--primary)' : 'var(--text-dim)'}>{c}</text>)}
        <text x="14" y="58" fontSize="12" fill="var(--text)">pattern: F B T</text>
        <rect className="ptr" x="8" y="10" width="18" height="26" rx="3" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">capitals must match in order; lowercase letters may be skipped</text>
      </svg>
      <p className="cap">Walk query and pattern together: match the next capital letter, otherwise skip a lowercase letter.</p>
    </div>
  );
}
