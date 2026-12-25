export default function OverviewVisual() {
  return (
    <div className="ov-1002" role="img" aria-label="Three words each tallied by letter; the minimum count across the three words gives each common letter">
      <style>{`
        .ov-1002 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1002 .min { animation: ov1002-m 4s ease-in-out infinite; }
        .ov-1002 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1002-m { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1002 .min { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="26" fontSize="12" fill="var(--text)">bella: b2 e1 l2 a1</text>
        <text x="14" y="50" fontSize="12" fill="var(--text)">label: l2 a1 b1 e1</text>
        <text x="14" y="74" fontSize="12" fill="var(--text)">roller: r1 o1 l2 e2</text>
        <text className="min" x="14" y="94" fontSize="12" fill="var(--primary)">common: e1 l2 ... (minimum per letter)</text>
      </svg>
      <p className="cap">Take the minimum count of each letter over all words, and repeat each letter that many times.</p>
    </div>
  );
}
