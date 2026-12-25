export default function OverviewVisual() {
  return (
    <div className="ov-1067" role="img" aria-label="A number range split place by place; each digit position counts how often the target digit appears">
      <style>{`
        .ov-1067 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1067 .pl { animation: ov1067-p 4s ease-in-out infinite; }
        .ov-1067 .p2 { animation-delay: 1.3s; } .ov-1067 .p3 { animation-delay: 2.6s; }
        .ov-1067 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1067-p { 0%, 100% { opacity: 0.3; } 40%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1067 .pl { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['1', '2', '3'].map((d, i) => <g key={i} className={'pl' + (i ? ' p' + (i + 1) : '')}><rect x={14 + i * 52} y="30" width="42" height="30" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={35 + i * 52} y="51" textAnchor="middle" fontSize="14" fill="var(--text)">{d}</text></g>)}
        <text x="140" y="88" textAnchor="middle" fontSize="11" fill="var(--text-dim)">count the target digit in each place, from the top bound</text>
      </svg>
      <p className="cap">Split the bound digit by digit; each position adds counts for the full ranges below it.</p>
    </div>
  );
}
