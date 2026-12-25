export default function OverviewVisual() {
  return (
    <div className="ov-964" role="img" aria-label="A target number built from copies of one base number joined by plus, minus, times and divide, the number of operators counted per digit">
      <style>{`
        .ov-964 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-964 .op { animation: ov964-o 4s ease-in-out infinite; }
        .ov-964 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov964-o { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-964 .op { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="40" fontSize="13" fill="var(--text)">x/x + x/x = 2x</text>
        <text className="op" x="14" y="66" fontSize="12" fill="var(--primary)">target 2 with base x = 2 digits?</text>
        <text x="14" y="90" fontSize="11" fill="var(--text-dim)">read the target in base x; each digit costs operators</text>
      </svg>
      <p className="cap">Write the target in base x. Each digit needs a few copies of x and operators, so the costs add up.</p>
    </div>
  );
}
