export default function OverviewVisual() {
  return (
    <div className="ov-1015" role="img" aria-label="Remainders when building 1, 11, 111 and so on modulo k; the walk stops when a remainder of zero appears or repeats">
      <style>{`
        .ov-1015 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1015 .rem { animation: ov1015-r 4s ease-in-out infinite; }
        .ov-1015 .r2 { animation-delay: 1.2s; } .ov-1015 .r3 { animation-delay: 2.4s; }
        .ov-1015 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1015-r { 0%, 100% { opacity: 0.3; } 40%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1015 .rem { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['1', '11', '111'].map((n, i) => <g key={n} className={'rem' + (i ? ' r' + (i + 1) : '')}><rect x={14 + i * 88} y="30" width="76" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={52 + i * 88} y="52" textAnchor="middle" fontSize="12" fill="var(--text)">{n} mod k</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each digit: remainder × 10 + 1, mod k</text>
      </svg>
      <p className="cap">Track only remainders. If one repeats without hitting zero, no length works.</p>
    </div>
  );
}
