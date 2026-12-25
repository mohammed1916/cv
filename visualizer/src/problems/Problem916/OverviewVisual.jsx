export default function OverviewVisual() {
  return (
    <div className="ov-916" role="img" aria-label="Word requirements merge into a maximum letter-count profile; each candidate word is tested against it">
      <style>{`
        .ov-916 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-916 .ok { animation: ov916-ok 4s ease-in-out infinite; }
        .ov-916 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov916-ok { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-916 .ok { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="20" fontSize="11" fill="var(--text-dim)">requirement: a×2, b×1</text>
        <rect x="14" y="30" width="100" height="22" rx="5" fill="var(--surface2)" stroke="var(--border)" />
        <text x="64" y="45" textAnchor="middle" fontSize="11" fill="var(--text)">merge</text>
        <text className="ok" x="150" y="46" fontSize="12" fill="var(--primary)">aab ✓</text>
        <text className="ok" x="210" y="46" fontSize="12" fill="#b45309">ab ✗</text>
        <text x="14" y="90" fontSize="11" fill="var(--text-dim)">a word counts only if it covers every letter requirement</text>
      </svg>
      <p className="cap">Merge the needed letter counts into one maximum requirement, then keep the words that meet it.</p>
    </div>
  );
}
