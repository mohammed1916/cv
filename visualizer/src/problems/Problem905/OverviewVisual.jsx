export default function OverviewVisual() {
  return (
    <div className="ov-905" role="img" aria-label="Mixed numbers: two pointers from the ends move inward, swapping odd values to the right and even values to the left">
      <style>{`
        .ov-905 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-905 .ptr { animation: ov905-ptr 4s ease-in-out infinite; }
        .ov-905 .p2 { animation-delay: 0s; animation-direction: reverse; }
        .ov-905 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov905-ptr { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(70px); } }
        @media (prefers-reduced-motion: reduce) { .ov-905 .ptr { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[3, 1, 4, 2, 5, 6].map((v, i) => (
          <g key={i}>
            <rect x={14 + i * 42} y="34" width="34" height="30" rx="6" fill={v % 2 ? 'var(--surface2)' : 'var(--primary)'} stroke="var(--border)" />
            <text x={31 + i * 42} y="54" textAnchor="middle" fontSize="13" fill={v % 2 ? 'var(--text)' : '#fff'}>{v}</text>
          </g>
        ))}
        <polygon className="ptr" points="31,22 39,12 23,12" fill="var(--primary)" />
        <polygon className="ptr p2" points="241,22 249,12 233,12" fill="#b45309" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">shaded = even, moved to the front</text>
      </svg>
      <p className="cap">Scan from both ends; when the left value is odd and the right is even, swap them.</p>
    </div>
  );
}
