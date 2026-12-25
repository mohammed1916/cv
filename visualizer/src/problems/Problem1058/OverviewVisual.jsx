export default function OverviewVisual() {
  return (
    <div className="ov-1058" role="img" aria-label="Decimal prices each rounded down or up, with the total of rounded prices matching the target and the rounding error summed">
      <style>{`
        .ov-1058 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1058 .up { animation: ov1058-u 4s ease-in-out infinite; }
        .ov-1058 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1058-u { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1058 .up { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[['0.7', '1'], ['2.3', '2'], ['3.4', '4']].map(([p, r], i) => <g key={p}><rect x={14 + i * 88} y="28" width="76" height="34" rx="6" fill="var(--surface2)" stroke="var(--border)" /><text x={52 + i * 88} y="48" textAnchor="middle" fontSize="11" fill="var(--text)">{p} → {r}</text></g>)}
        <text className="up" x="140" y="86" textAnchor="middle" fontSize="11" fill="var(--primary)">sum of rounded = target; least total error</text>
      </svg>
      <p className="cap">Each price either rounds down or up. Choose the cheapest set of rounds that makes the sum hit the target.</p>
    </div>
  );
}
