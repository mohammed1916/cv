export default function OverviewVisual() {
  return (
    <div className="ov-1063" role="img" aria-label="Values scanned left to right on a stack; each value's valid subarrays end where a smaller value pops it">
      <style>{`
        .ov-1063 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-1063 .arc { animation: ov1063-a 4s ease-in-out infinite; }
        .ov-1063 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov1063-a { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-1063 .arc { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[1, 4, 2, 5].map((v, i) => <g key={i}><rect x={14 + i * 60} y="60" width="44" height="26" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={36 + i * 60} y="78" textAnchor="middle" fontSize="12" fill="var(--text)">{v}</text></g>)}
        <path className="arc" d="M 36 58 Q 96 20 150 58" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <text x="140" y="24" textAnchor="middle" fontSize="11" fill="var(--text-dim)">the valid subarrays starting at 1 stop before a smaller value</text>
      </svg>
      <p className="cap">A monotonic stack tells each value how far it stays the minimum, so its subarray count follows directly.</p>
    </div>
  );
}
