export default function OverviewVisual() {
  return (
    <div className="ov-951" role="img" aria-label="Two trees side by side; at each node the children may be swapped, and the matching is checked recursively">
      <style>{`
        .ov-951 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-951 .swap { animation: ov951-s 4s ease-in-out infinite; }
        .ov-951 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov951-s { 0%, 40% { transform: translateX(0); } 60%, 100% { transform: translateX(16px); } }
        @media (prefers-reduced-motion: reduce) { .ov-951 .swap { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <g stroke="var(--border)" strokeWidth="2"><line x1="70" y1="20" x2="40" y2="70" /><line x1="70" y1="20" x2="100" y2="70" /><line x1="210" y1="20" x2="180" y2="70" /><line x1="210" y1="20" x2="240" y2="70" /></g>
        <circle cx="70" cy="20" r="11" fill="var(--primary)" /><circle cx="210" cy="20" r="11" fill="var(--primary)" />
        <circle cx="40" cy="70" r="10" fill="var(--surface2)" stroke="var(--border)" /><circle cx="100" cy="70" r="10" fill="var(--surface2)" stroke="var(--border)" />
        <g className="swap"><circle cx="180" cy="70" r="10" fill="#b45309" /></g><circle cx="240" cy="70" r="10" fill="var(--surface2)" stroke="var(--border)" />
        <text x="140" y="102" textAnchor="middle" fontSize="11" fill="var(--text-dim)">children may swap at each node</text>
      </svg>
      <p className="cap">At each node, match the two trees either as-is or with children swapped. Both branches must agree.</p>
    </div>
  );
}
