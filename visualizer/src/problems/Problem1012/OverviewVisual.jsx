export default function OverviewVisual() {
  return (
    <div className="ov-1012" role="img" aria-label="Numbers up to a limit split by digit count; numbers with a repeated digit are found by subtracting the all-distinct count">
      <style>{`
        .ov-1012 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1012 .rep { animation: ov1012-r 4s ease-in-out infinite; }
        .ov-1012 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1012-r { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1012 .rep { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="30" fontSize="12" fill="var(--text)">all numbers ≤ n</text>
        <text x="14" y="56" fontSize="12" fill="var(--text)">− all distinct-digit numbers ≤ n</text>
        <text className="rep" x="14" y="84" fontSize="13" fill="var(--primary)">= numbers with a repeated digit</text>
      </svg>
      <p className="cap">Count the all-different-digit numbers by digit length, then subtract them from the total.</p>
    </div>
  );
}
