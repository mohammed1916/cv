export default function OverviewVisual() {
  return (
    <div className="ov-1056" role="img" aria-label="A number rotated digit by digit; if the result is a different valid number, the number is confusing">
      <style>{`
        .ov-1056 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1056 .rot { animation: ov1056-r 4s ease-in-out infinite; }
        .ov-1056 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1056-r { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1056 .rot { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="36" fontSize="16" fill="var(--text)">6 9 1</text>
        <text className="rot" x="150" y="36" fontSize="16" fill="var(--primary)">1 6 9 → 169 ✓</text>
        <text x="14" y="70" fontSize="16" fill="var(--text)">1 1 0</text>
        <text x="150" y="70" fontSize="12" fill="#b45309">0 1 1 → 11 (same) ✗</text>
        <text x="14" y="94" fontSize="11" fill="var(--text-dim)">digits 0, 1, 6, 8, 9 rotate; others are invalid</text>
      </svg>
      <p className="cap">Rotate each digit 180 degrees from the last digit; a confusing number changes when rotated.</p>
    </div>
  );
}
