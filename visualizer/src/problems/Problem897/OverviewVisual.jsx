export default function OverviewVisual() {
  return (
    <div className="ov-897" role="img" aria-label="A search tree is walked in order and each node is relinked into a single right-leaning chain">
      <style>{`
        .ov-897 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-897 .link { stroke-dasharray: 60; stroke-dashoffset: 60; animation: ov897-link 5s ease-in-out infinite; }
        .ov-897 .l2 { animation-delay: 1.2s; } .ov-897 .l3 { animation-delay: 2.4s; }
        .ov-897 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov897-link { 0%, 10% { stroke-dashoffset: 60; } 40%, 100% { stroke-dashoffset: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-897 .link { animation: none; stroke-dashoffset: 0; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="60" y1="30" x2="30" y2="70" stroke="var(--border)" strokeWidth="2" />
        <line x1="60" y1="30" x2="90" y2="70" stroke="var(--border)" strokeWidth="2" />
        {[[60, 30], [30, 70], [90, 70]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="11" fill="var(--surface2)" stroke="var(--border)" />)}
        <path className="link" d="M 90 80 L 150 40 L 210 60 L 260 30" pathLength="60" fill="none" stroke="var(--primary)" strokeWidth="2" />
        {[[150, 40], [210, 60], [260, 30]].map(([x, y], i) => <circle key={'c' + i} cx={x} cy={y} r="10" fill="var(--primary)" />)}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">in-order walk: each node links to the next one</text>
      </svg>
      <p className="cap">In-order traversal gives sorted values. Relink each node as the right child of the previous one.</p>
    </div>
  );
}
