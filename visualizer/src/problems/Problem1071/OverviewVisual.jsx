export default function OverviewVisual() {
  return (
    <div className="ov-1071" role="img" aria-label="Two strings that both repeat a common base; the candidate base is tested by joining the strings in both orders">
      <style>{`
        .ov-1071 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1071 .eq { animation: ov1071-e 4s ease-in-out infinite; }
        .ov-1071 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1071-e { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1071 .eq { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="30" fontSize="13" fill="var(--text)">ABC + ABC  vs  ABC + ABC</text>
        <text x="14" y="54" fontSize="13" fill="var(--text)">ABCABC</text>
        <text className="eq" x="14" y="80" fontSize="13" fill="var(--primary)">s1 + s2 = s2 + s1 → a common base exists</text>
      </svg>
      <p className="cap">If joining the two strings in both orders gives the same result, the longest common base is the gcd of their lengths.</p>
    </div>
  );
}
