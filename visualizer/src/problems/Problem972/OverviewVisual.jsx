export default function OverviewVisual() {
  return (
    <div className="ov-972" role="img" aria-label="Two repeating decimals each rewritten as a fraction, then compared by cross-multiplying">
      <style>{`
        .ov-972 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-972 .eq { animation: ov972-e 4s ease-in-out infinite; }
        .ov-972 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov972-e { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-972 .eq { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="34" fontSize="13" fill="var(--text)">0.(3) = 1/3</text>
        <text x="14" y="62" fontSize="13" fill="var(--text)">0.(6) = 2/3</text>
        <text className="eq" x="160" y="48" fontSize="13" fill="var(--primary)">cross-multiply → equal</text>
        <text x="14" y="90" fontSize="11" fill="var(--text-dim)">compare numerator × denominator pairs</text>
      </svg>
      <p className="cap">Turn each string into an exact fraction, then compare the two by cross-multiplying.</p>
    </div>
  );
}
