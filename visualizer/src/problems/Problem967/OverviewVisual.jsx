export default function OverviewVisual() {
  return (
    <div className="ov-967" role="img" aria-label="Digits build up one at a time; each new digit must differ from the last by exactly k">
      <style>{`
        .ov-967 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-967 .d { animation: ov967-d 4s ease-in-out infinite; }
        .ov-967 .d2 { animation-delay: 1.3s; } .ov-967 .d3 { animation-delay: 2.6s; }
        .ov-967 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov967-d { 0%, 100% { opacity: 0.25; } 30%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-967 .d { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 6, 3, 2].map((v, i) => <g key={i} className={'d' + (i ? ' d' + (i + 1) : '')}><rect x={14 + i * 52} y="30" width="40" height="34" rx="6" fill="var(--primary)" /><text x={34 + i * 52} y="53" textAnchor="middle" fontSize="16" fill="#fff">{v}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">neighbouring digits differ by exactly k</text>
      </svg>
      <p className="cap">Grow n-digit numbers one digit at a time; keep only the next digits exactly k away from the last.</p>
    </div>
  );
}
