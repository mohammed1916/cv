export default function OverviewVisual() {
  return (
    <div className="ov-997" role="img" aria-label="A trust graph: the town judge is the one person everyone trusts and who trusts nobody, shown by arrow counts">
      <style>{`
        .ov-997 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-997 .judge { animation: ov997-j 3.5s ease-in-out infinite; }
        .ov-997 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov997-j { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-997 .judge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 110" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="2"><line x1="50" y1="30" x2="150" y2="60" /><line x1="50" y1="88" x2="150" y2="60" /><line x1="110" y1="30" x2="150" y2="60" /></g>
        <circle cx="50" cy="30" r="12" fill="var(--surface2)" stroke="var(--border)" /><circle cx="50" cy="88" r="12" fill="var(--surface2)" stroke="var(--border)" /><circle cx="110" cy="30" r="12" fill="var(--surface2)" stroke="var(--border)" />
        <circle className="judge" cx="170" cy="60" r="14" fill="var(--primary)" />
        <text x="170" y="64" textAnchor="middle" fontSize="11" fill="#fff">judge</text>
        <text x="120" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">judge: in-degree n-1, out-degree 0</text>
      </svg>
      <p className="cap">Count incoming trust and outgoing trust per person. The judge has n-1 incoming and zero outgoing.</p>
    </div>
  );
}
