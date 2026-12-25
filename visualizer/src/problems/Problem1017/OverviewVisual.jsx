export default function OverviewVisual() {
  return (
    <div className="ov-1017" role="img" aria-label="A number divided by negative two each step; the remainder becomes a digit and place values alternate in sign">
      <style>{`
        .ov-1017 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1017 .step { animation: ov1017-s 4.5s ease-in-out infinite; }
        .ov-1017 .s2 { animation-delay: 1.2s; } .ov-1017 .s3 { animation-delay: 2.4s; }
        .ov-1017 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1017-s { 0%, 100% { opacity: 0.3; } 30%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1017 .step { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['3 ÷ −2', 'r 1'], ['−1 ÷ −2', 'r 1'], ['1 ÷ −2', 'r 1']].map(([a, b], i) => <g key={i} className={'step' + (i ? ' s' + (i + 1) : '')}><rect x={14 + i * 88} y="30" width="76" height="40" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={52 + i * 88} y="48" textAnchor="middle" fontSize="11" fill="var(--text)">{a}</text><text x={52 + i * 88} y="63" textAnchor="middle" fontSize="11" fill="var(--primary)">{b}</text></g>)}
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">read remainders bottom-up: 111</text>
      </svg>
      <p className="cap">Divide by −2 each step, keeping remainders 0 or 1; the digits read in reverse give the answer.</p>
    </div>
  );
}
