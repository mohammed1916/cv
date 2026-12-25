export default function OverviewVisual() {
  return (
    <div className="ov-959" role="img" aria-label="A square grid with slashes splitting each cell into triangles; neighbouring triangles merge into regions">
      <style>{`
        .ov-959 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-959 .merge { animation: ov959-m 4s ease-in-out infinite; }
        .ov-959 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov959-m { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-959 .merge { animation: none; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 300 }} aria-hidden="true">
        {[0, 1].map(r => [0, 1].map(c => <g key={r + '' + c}><rect x={40 + c * 60} y={14 + r * 50} width="56" height="46" fill="var(--surface2)" stroke="var(--border)" /><line x1={40 + c * 60} y1={60 + r * 50} x2={96 + c * 60} y2={14 + r * 50} stroke="var(--primary)" strokeWidth="2" /></g>))}
        <path className="merge" d="M 96 30 L 100 30" stroke="#b45309" strokeWidth="4" />
        <text x="120" y="114" textAnchor="middle" fontSize="11" fill="var(--text-dim)">slashes split cells; touching triangles join</text>
      </svg>
      <p className="cap">Split each cell into four triangles, join neighbours across open edges, and count the connected groups.</p>
    </div>
  );
}
