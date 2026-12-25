export default function OverviewVisual() {
  return (
    <div className="ov-868" role="img" aria-label="Binary digits of a number with a bracket measuring the gap between two consecutive ones">
      <style>{`
        .ov-868 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-868 .gap { animation: ov868-gap 3.6s ease-in-out infinite; }
        .ov-868 .scan { animation: ov868-scan 3.6s linear infinite; }
        .ov-868 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov868-gap { 0%, 30% { opacity: 0; } 50%, 90% { opacity: 1; } 100% { opacity: 0; } }
        @keyframes ov868-scan { 0% { transform: translateX(0); } 100% { transform: translateX(144px); } }
        @media (prefers-reduced-motion: reduce) { .ov-868 * { animation: none !important; } .ov-868 .gap { opacity: 1; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {'1000100'.split('').map((b, i) => (
          <g key={i}>
            <rect x={14 + i * 32} y="34" width="26" height="30" rx="5" fill={b === '1' ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
            <text x={27 + i * 32} y="55" textAnchor="middle" fontSize="13" fill={b === '1' ? '#fff' : 'var(--text)'}>{b}</text>
          </g>
        ))}
        <rect className="scan" x="10" y="28" width="26" height="42" rx="6" fill="none" stroke="#b45309" strokeWidth="2" />
        <path className="gap" d="M 27 84 H 123 M 27 80 V 88 M 123 80 V 88" stroke="#b45309" strokeWidth="2" fill="none" />
        <text className="gap" x="75" y="102" textAnchor="middle" fontSize="11" fill="#b45309">gap = 4</text>
      </svg>
      <p className="cap">Scan the bits; the distance between two neighbouring 1s is the answer candidate.</p>
    </div>
  );
}
