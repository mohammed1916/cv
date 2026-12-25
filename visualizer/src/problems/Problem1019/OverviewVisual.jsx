export default function OverviewVisual() {
  return (
    <div className="ov-1019" role="img" aria-label="A linked list of values; each node looks ahead for the first larger value using a waiting stack">
      <style>{`
        .ov-1019 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1019 .ans { animation: ov1019-a 4s ease-in-out infinite; }
        .ov-1019 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1019-a { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1019 .ans { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[2, 7, 4, 3, 5].map((v, i) => <g key={i}><circle cx={24 + i * 50} cy="40" r="16" fill="var(--surface2)" stroke="var(--border)" /><text x={24 + i * 50} y="45" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text><text className="ans" x={24 + i * 50} y="80" textAnchor="middle" fontSize="11" fill="var(--primary)">{[7, 0, 5, 5, 0][i]}</text></g>)}
        <text x="140" y="98" textAnchor="middle" fontSize="11" fill="var(--text-dim)">answer under each node: the next larger value (0 if none)</text>
      </svg>
      <p className="cap">Hold nodes on a stack that are still waiting for a larger value; each new value resolves the waiting ones it beats.</p>
    </div>
  );
}
