export default function OverviewVisual() {
  return (
    <div className="ov-933" role="img" aria-label="A timeline of pings; a three thousand unit window slides forward, counting pings inside it and fading ones that have expired">
      <style>{`
        .ov-933 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-933 .win { animation: ov933-win 5s linear infinite; }
        .ov-933 .old { animation: ov933-old 5s linear infinite; }
        .ov-933 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov933-win { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @keyframes ov933-old { 0%, 100% { opacity: 1; } 50% { opacity: 0.2; } }
        @media (prefers-reduced-motion: reduce) { .ov-933 .win, .ov-933 .old { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="14" y1="60" x2="266" y2="60" stroke="var(--border)" strokeWidth="2" />
        {[20, 80, 140, 170, 210].map((t, i) => <circle key={t} className={i < 2 ? 'old' : ''} cx={t + 10} cy="60" r="5" fill="var(--primary)" />)}
        <rect className="win" x="14" y="28" width="90" height="24" rx="5" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">count pings in the last 3000 time units</text>
      </svg>
      <p className="cap">New pings join the queue; drop any ping older than the window. The queue length is the answer.</p>
    </div>
  );
}
