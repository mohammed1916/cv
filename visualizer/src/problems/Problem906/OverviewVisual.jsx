export default function OverviewVisual() {
  return (
    <div className="ov-906" role="img" aria-label="Palindromic roots in a range are squared; a result counts only if it is also a palindrome">
      <style>{`
        .ov-906 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-906 .sq { animation: ov906-sq 4.5s ease-in-out infinite; }
        .ov-906 .s2 { animation-delay: 1.5s; }
        .ov-906 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov906-sq { 0%, 15% { opacity: 0.3; } 35%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-906 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="30" fontSize="12" fill="var(--text)">root 11 → 121 ✓</text>
        <text x="14" y="54" fontSize="12" fill="var(--text)">root 12 → skip</text>
        <text className="sq" x="150" y="30" fontSize="12" fill="var(--primary)">121 palindrome</text>
        <text className="sq s2" x="150" y="54" fontSize="12" fill="#b45309">square 144 not palindrome</text>
        <text x="14" y="84" fontSize="11" fill="var(--text-dim)">build palindromes from half-strings, then square</text>
      </svg>
      <p className="cap">Generate palindromic roots, square each one, and keep the squares that are themselves palindromes.</p>
    </div>
  );
}
