export default function OverviewVisual() {
  return (
    <div className="ov-1068" role="img" aria-label="A sales table and a product table joined on product id; each sale gains its product name">
      <style>{`
        .ov-1068 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1068 .join { animation: ov1068-j 4s ease-in-out infinite; }
        .ov-1068 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1068-j { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1068 .join { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="14" y="22" fontSize="11" fill="var(--text-dim)">sales: product id, year, amount</text>
        <text className="join" x="14" y="46" fontSize="12" fill="var(--primary)">id 7 · 2019 · 500 → name joined</text>
        <text x="14" y="72" fontSize="11" fill="var(--text-dim)">products: id, name</text>
        <text x="14" y="94" fontSize="11" fill="var(--text)">7 → "Keyboard" (sample names invented)</text>
      </svg>
      <p className="cap">Join each sale to its product on the id, then report product name, year and amount.</p>
    </div>
  );
}
