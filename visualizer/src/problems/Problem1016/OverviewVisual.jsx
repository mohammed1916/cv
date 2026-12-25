export default function OverviewVisual() {
  return (
    <div className="ov-1016" role="img" aria-label="A binary string and the binary spellings of numbers from one to n; each spelling is checked for appearance as a substring">
      <style>{`
        .ov-1016 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1016 .hit { animation: ov1016-h 3.8s ease-in-out infinite; }
        .ov-1016 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1016-h { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1016 .hit { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="30" fontSize="12" fill="var(--text)">string: 0110111</text>
        <text className="hit" x="14" y="56" fontSize="12" fill="var(--primary)">find "1" ✓  "10" ✓  "11" ✓  "100" ✗</text>
        <text x="14" y="84" fontSize="11" fill="var(--text-dim)">every number from 1 to n must appear as a substring</text>
      </svg>
      <p className="cap">For each number from 1 to n, check whether its binary spelling appears inside the string.</p>
    </div>
  );
}
