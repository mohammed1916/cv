export default function OverviewVisual() {
  return (
    <div className="ov-893" role="img" aria-label="Each word splits into letters at even and odd positions; sorting both parts gives a shared key for the group">
      <style>{`
        .ov-893 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-893 .key { animation: ov893-key 4s ease-in-out infinite; }
        .ov-893 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov893-key { 0%, 30% { opacity: 0.2; } 60%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-893 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['a b c d', 'c d a b'].map((w, r) => (
          <g key={r}>
            <text x="10" y={28 + r * 26} fontSize="11" fill="var(--text)">{['abcd', 'cdab'][r]}</text>
          </g>
        ))}
        <text x="10" y="72" fontSize="11" fill="var(--text-dim)">even slots, sorted: a c</text>
        <text x="10" y="88" fontSize="11" fill="var(--text-dim)">odd slots, sorted: b d</text>
        <text className="key" x="150" y="56" fontSize="12" fill="var(--primary)">key = (ac, bd)</text>
        <text className="key" x="150" y="80" fontSize="11" fill="var(--text-dim)">same key → same group</text>
      </svg>
      <p className="cap">Swapping characters at equal positions never changes the key, so equal keys form one group.</p>
    </div>
  );
}
