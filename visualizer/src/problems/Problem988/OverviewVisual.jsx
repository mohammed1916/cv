export default function OverviewVisual() {
  return (
    <div className="ov-988" role="img" aria-label="Paths from each leaf up to the root are read as letters; the smallest string among them is kept">
      <style>{`
        .ov-988 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-988 .best { animation: ov988-b 4s ease-in-out infinite; }
        .ov-988 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov988-b { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-988 .best { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="30" fontSize="12" fill="var(--text)">leaf path: "bad"</text>
        <text className="best" x="14" y="56" fontSize="12" fill="var(--primary)">leaf path: "abc" ← smallest</text>
        <text x="14" y="82" fontSize="12" fill="var(--text-dim)">shorter prefix sorts first: "ab" &lt; "abc"</text>
      </svg>
      <p className="cap">Build each root-to-leaf string from the leaf upward and keep the smallest, comparing from the start.</p>
    </div>
  );
}
