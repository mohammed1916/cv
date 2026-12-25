export default function OverviewVisual() {
  return (
    <div className="ov-937" role="img" aria-label="Log lines: letter logs are sorted by their content, digit logs keep their original order at the end">
      <style>{`
        .ov-937 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-937 .let { animation: ov937-let 4s ease-in-out infinite; }
        .ov-937 .dig { animation: ov937-dig 4s ease-in-out infinite; }
        .ov-937 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov937-let { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes ov937-dig { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-937 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['b cat', 'a dog', 'c 12'].map((l, i) => <g key={l} className="let"><rect x="14" y={10 + i * 26} width="160" height="20" rx="5" fill="var(--primary)" opacity="0.8" /><text x="24" y={24 + i * 26} fontSize="11" fill="#fff">{l}</text></g>)}
        {['x 5 7', 'y 3 9'].map((l, i) => <g key={l} className="dig"><rect x="14" y={72 + i * 26} width="160" height="20" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="24" y={86 + i * 26} fontSize="11" fill="var(--text)">{l}</text></g>)}
        <text x="200" y="40" fontSize="11" fill="var(--text-dim)">letters sorted</text>
        <text x="200" y="88" fontSize="11" fill="var(--text-dim)">digits kept in order</text>
      </svg>
      <p className="cap">Letter logs sort by their content, then identifier. Digit logs keep their original order after them.</p>
    </div>
  );
}
