export default function OverviewVisual() {
  return (
    <div className="ov-889" role="img" aria-label="A preorder list and a postorder list: the value after the root in preorder marks where the left subtree ends in postorder">
      <style>{`
        .ov-889 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-889 .mark { animation: ov889-pulse 3.5s ease-in-out infinite; }
        .ov-889 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov889-pulse { 0%, 100% { stroke-width: 1; opacity: 0.4; } 50% { stroke-width: 3; opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-889 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="18" fontSize="10" fill="var(--text-dim)">pre</text>
        {[1, 2, 4, 5, 3].map((v, i) => <rect key={'p' + i} x={34 + i * 46} y="6" width="36" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" />)}
        {[1, 2, 4, 5, 3].map((v, i) => <text key={'pt' + i} x={52 + i * 46} y="21" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text>)}
        <text x="10" y="70" fontSize="10" fill="var(--text-dim)">post</text>
        {[4, 5, 2, 3, 1].map((v, i) => <rect key={'q' + i} x={34 + i * 46} y="58" width="36" height="22" rx="4" fill="var(--surface2)" stroke="var(--border)" />)}
        {[4, 5, 2, 3, 1].map((v, i) => <text key={'qt' + i} x={52 + i * 46} y="73" textAnchor="middle" fontSize="11" fill="var(--text)">{v}</text>)}
        <rect className="mark" x="34" y="2" width="82" height="30" rx="6" fill="none" stroke="var(--primary)" />
        <rect className="mark" x="34" y="54" width="128" height="30" rx="6" fill="none" stroke="#b45309" />
        <text x="140" y="110" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the next value after the root sets the left subtree size</text>
      </svg>
      <p className="cap">Pre-order names the root first; post-order ends with it. Use the pair to split left and right.</p>
    </div>
  );
}
