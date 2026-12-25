export default function OverviewVisual() {
  return (
    <div className="ov-927" role="img" aria-label="A row of bits split into three parts that must read the same; the ones are divided into thirds and the parts are compared">
      <style>{`
        .ov-927 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-927 .part { animation: ov927-p 4.5s ease-in-out infinite; }
        .ov-927 .p2 { animation-delay: 0.7s; } .ov-927 .p3 { animation-delay: 1.4s; }
        .ov-927 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov927-p { 0%, 100% { opacity: 0.4; } 40%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-927 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'101101101'.split('').map((b, i) => (
          <rect key={i} className={'part' + (i < 3 ? '' : i < 6 ? ' p2' : ' p3')} x={12 + i * 28} y="34" width="22" height="24" rx="4" fill={b === '1' ? 'var(--primary)' : 'var(--surface2)'} stroke="var(--border)" />
        ))}
        <line x1="12" y1="72" x2="82" y2="72" stroke="#b45309" strokeWidth="2" /><line x1="96" y1="72" x2="166" y2="72" stroke="#b45309" strokeWidth="2" /><line x1="180" y1="72" x2="250" y2="72" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">three equal parts, same pattern</text>
      </svg>
      <p className="cap">Count the ones: they must divide into three equal groups. Then check the three parts match, trailing zeros aside.</p>
    </div>
  );
}
