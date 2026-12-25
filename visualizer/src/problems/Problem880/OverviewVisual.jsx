export default function OverviewVisual() {
  return (
    <div className="ov-880" role="img" aria-label="A decoded word is measured by length without writing it out, then a cursor walks backwards to find the character at index k">
      <style>{`
        .ov-880 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-880 .cursor { animation: ov880-back 5s ease-in-out infinite; }
        .ov-880 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov880-back { 0% { transform: translateX(0); } 100% { transform: translateX(-160px); } }
        @media (prefers-reduced-motion: reduce) { .ov-880 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a', '2', 'b', '3'].map((ch, i) => (
          <rect key={i} x={20 + i * 40} y="34" width="32" height="28" rx="4" fill="var(--surface2)" stroke="var(--border)" />
        ))}
        {['a', '2', 'b', '3'].map((ch, i) => <text key={'t' + i} x={36 + i * 40} y="53" textAnchor="middle" fontSize="12" fill="var(--text)">{ch}</text>)}
        <g className="cursor"><polygon points="180,16 186,6 192,16" fill="var(--primary)" /></g>
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">length of decoded text tracked, then the cursor walks back</text>
      </svg>
      <p className="cap">Skip writing the long string: track its length, and walk backwards through the repeats.</p>
    </div>
  );
}
