export default function OverviewVisual() {
  return (
    <div className="ov-1038" role="img" aria-label="A search tree is walked from largest to smallest; a running sum adds each value to the node it is turned into">
      <style>{`
        .ov-1038 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1038 .run { animation: ov1038-r 4.5s steps(3, end) infinite; }
        .ov-1038 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1038-r { 0% { opacity: 0.2; } 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1038 .run { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[4, 2, 6, 1, 3, 5, 7].map((v, i) => <text key={i} className="run" style={{ animationDelay: i * 0.1 + 's' }} x={24 + i * 38} y="30" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text>)}
        <text x="140" y="64" textAnchor="middle" fontSize="12" fill="var(--primary)">visit 7, 6, 5 … accumulate the sum</text>
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each node becomes the sum of itself and all larger values</text>
      </svg>
      <p className="cap">Reverse in-order walks visit values largest first; each node receives the running total so far.</p>
    </div>
  );
}
