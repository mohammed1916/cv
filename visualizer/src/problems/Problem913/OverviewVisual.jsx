export default function OverviewVisual() {
  return (
    <div className="ov-913" role="img" aria-label="A grid of mouse and cat positions; results propagate backwards from terminal states, marking wins and forced losses">
      <style>{`
        .ov-913 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-913 .win { animation: ov913-w 4s ease-in-out infinite; }
        .ov-913 .loss { animation: ov913-l 4s ease-in-out infinite; animation-delay: 1.3s; }
        .ov-913 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov913-w { 0%, 100% { opacity: 0.2; } 40%, 80% { opacity: 1; } }
        @keyframes ov913-l { 0%, 100% { opacity: 0.2; } 40%, 80% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-913 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        {[0, 1, 2, 3].map(i => <circle key={i} cx={30 + i * 60} cy="40" r="14" fill="var(--surface2)" stroke="var(--border)" />)}
        <circle className="win" cx="30" cy="40" r="10" fill="var(--primary)" />
        <text x="30" y="66" textAnchor="middle" fontSize="10" fill="var(--text-dim)">mouse wins</text>
        <circle className="loss" cx="210" cy="40" r="10" fill="#b45309" />
        <text x="210" y="66" textAnchor="middle" fontSize="10" fill="var(--text-dim)">cat wins</text>
        <text x="120" y="100" textAnchor="middle" fontSize="11" fill="var(--text-dim)">start from ends, label backwards</text>
      </svg>
      <p className="cap">Label finished games first, then mark any state whose every move leads to a known result.</p>
    </div>
  );
}
