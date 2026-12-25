export default function OverviewVisual() {
  return (
    <div className="ov-1046" role="img" aria-label="A max-heap of stones: the two heaviest smash, the remainder goes back in, and the last stone is the answer">
      <style>{`
        .ov-1046 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1046 .smash { animation: ov1046-s 4s ease-in-out infinite; }
        .ov-1046 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1046-s { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1046 .smash { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <circle className="smash" cx="60" cy="40" r="20" fill="var(--primary)" /><circle className="smash" cx="130" cy="40" r="16" fill="#b45309" />
        <text x="60" y="45" textAnchor="middle" fontSize="13" fill="#fff">8</text><text x="130" y="45" textAnchor="middle" fontSize="13" fill="#fff">7</text>
        <text x="180" y="44" fontSize="13" fill="var(--text)">→ 1 back in the heap</text>
        <text x="140" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the two heaviest stones smash each round</text>
      </svg>
      <p className="cap">Use a max-heap: pop the two heaviest, push back their difference if non-zero, and repeat until one remains.</p>
    </div>
  );
}
