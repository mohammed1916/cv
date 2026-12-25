export default function OverviewVisual() {
  return (
    <div className="ov-1042" role="img" aria-label="Gardens connected in a graph are coloured one at a time with flower types no neighbour uses">
      <style>{`
        .ov-1042 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1042 .pick { animation: ov1042-p 4s ease-in-out infinite; }
        .ov-1042 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1042-p { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1042 .pick { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="2"><line x1="50" y1="30" x2="120" y2="60" /><line x1="120" y1="60" x2="190" y2="30" /><line x1="50" y1="30" x2="190" y2="30" /><line x1="120" y1="60" x2="120" y2="100" /></g>
        {[[50, 30, 1], [120, 60, 2], [190, 30, 3], [120, 100, 1]].map(([x, y, f], i) => <g key={i} className="pick" style={{ animationDelay: i * 0.3 + 's' }}><circle cx={x} cy={y} r="13" fill={['var(--primary)', '#b45309', '#0f766e'][f - 1]} /><text x={x} y={y + 4} textAnchor="middle" fontSize="11" fill="#fff">{f}</text></g>)}
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each garden picks a flower no neighbour has</text>
      </svg>
      <p className="cap">Colour each garden with the smallest flower type not used by its already-coloured neighbours; at most four types are needed.</p>
    </div>
  );
}
