export default function OverviewVisual() {
  return (
    <div className="ov-878" role="img" aria-label="Two repeating marks at multiples of a and b, merged on one line to find the nth position that is a multiple of either">
      <style>{`
        .ov-878 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-878 .hit { animation: ov878-hit 4s ease-in-out infinite; }
        .ov-878 .h2 { animation-delay: 0.5s; } .ov-878 .h3 { animation-delay: 1.2s; } .ov-878 .h4 { animation-delay: 2.4s; }
        .ov-878 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov878-hit { 0%, 100% { opacity: 0.25; } 30%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-878 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <line x1="14" y1="40" x2="266" y2="40" stroke="var(--border)" strokeWidth="2" />
        <line x1="14" y1="80" x2="266" y2="80" stroke="var(--border)" strokeWidth="2" />
        {[60, 120, 180, 240].map((x, i) => <circle key={'a' + x} className={'hit' + (i ? ' h' + (i + 1) : '')} cx={x} cy="40" r="6" fill="var(--primary)" />)}
        {[90, 180].map((x, i) => <circle key={'b' + x} className={'hit' + (i ? ' h3' : ' h2')} cx={x} cy="80" r="6" fill="#b45309" />)}
        <text x="140" y="104" textAnchor="middle" fontSize="11" fill="var(--text-dim)">multiples of a (top) and of b (bottom)</text>
      </svg>
      <p className="cap">Count how many multiples fall up to a value x, then binary search for the smallest x that reaches n.</p>
    </div>
  );
}
