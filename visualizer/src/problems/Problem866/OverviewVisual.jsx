export default function OverviewVisual() {
  return (
    <div className="ov-866" role="img" aria-label="Palindromes generated in order from half-strings, each one checked for primality">
      <style>{`
        .ov-866 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-866 .chip { opacity: 0; animation: ov866-in 6s ease-in-out infinite; }
        .ov-866 .c1 { animation-delay: 0s; } .ov-866 .c2 { animation-delay: 1s; } .ov-866 .c3 { animation-delay: 2s; }
        .ov-866 .c4 { animation-delay: 3s; } .ov-866 .c5 { animation-delay: 4s; }
        .ov-866 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov866-in { 0% { opacity: 0; transform: translateY(6px); } 10%, 60% { opacity: 1; transform: translateY(0); } 80%, 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-866 * { animation: none !important; opacity: 1 !important; } }
      `}</style>
      <svg viewBox="0 0 300 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['1', '11', '101', '131', '151'].map((p, i) => (
          <g key={p} className={'chip c' + (i + 1)}>
            <rect x={6 + i * 58} y="30" width="50" height="34" rx="8" fill="var(--surface2)" stroke="var(--border)" />
            <text x={31 + i * 58} y="52" textAnchor="middle" fontSize="13" fill="var(--text)">{p}</text>
            <text x={31 + i * 58} y="82" textAnchor="middle" fontSize="12" fill={i === 3 ? 'var(--primary)' : 'var(--text-dim)'}>{i === 3 ? 'prime' : '...'}</text>
          </g>
        ))}
      </svg>
      <p className="cap">Build palindromes from their left halves in increasing order and stop at the first prime that qualifies.</p>
    </div>
  );
}
