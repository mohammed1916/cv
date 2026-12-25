export default function OverviewVisual() {
  return (
    <div className="ov-917" role="img" aria-label="A string where letter tiles swap inward from both ends while symbols stay fixed in place">
      <style>{`
        .ov-917 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-917 .l { animation: ov917-l 4s ease-in-out infinite; }
        .ov-917 .r { animation: ov917-r 4s ease-in-out infinite; }
        .ov-917 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov917-l { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(96px); } }
        @keyframes ov917-r { 0%, 100% { transform: translateX(0); } 50% { transform: translateX(-96px); } }
        @media (prefers-reduced-motion: reduce) { .ov-917 .l, .ov-917 .r { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <g className="l"><rect x="14" y="30" width="30" height="30" rx="5" fill="var(--primary)" /><text x="29" y="50" textAnchor="middle" fontSize="13" fill="#fff">a</text></g>
        <text x="66" y="50" textAnchor="middle" fontSize="13" fill="var(--text-dim)">-</text>
        <rect x="90" y="30" width="30" height="30" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="105" y="50" textAnchor="middle" fontSize="13" fill="var(--text)">b</text>
        <rect x="170" y="30" width="30" height="30" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="185" y="50" textAnchor="middle" fontSize="13" fill="var(--text)">c</text>
        <g className="r"><rect x="236" y="30" width="30" height="30" rx="5" fill="#b45309" /><text x="251" y="50" textAnchor="middle" fontSize="13" fill="#fff">d</text></g>
        <text x="140" y="90" textAnchor="middle" fontSize="11" fill="var(--text-dim)">symbols stay put; only letters swap</text>
      </svg>
      <p className="cap">Two pointers from the ends swap letters and skip anything that is not a letter.</p>
    </div>
  );
}
