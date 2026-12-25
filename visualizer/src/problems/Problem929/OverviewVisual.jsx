export default function OverviewVisual() {
  return (
    <div className="ov-929" role="img" aria-label="Email addresses rewritten: dots in the name are removed and the part after a plus is dropped, then duplicates merge in a set">
      <style>{`
        .ov-929 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-929 .norm { animation: ov929-n 4.5s ease-in-out infinite; }
        .ov-929 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov929-n { 0%, 30% { opacity: 0.3; } 55%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-929 .norm { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="22" fontSize="11" fill="var(--text)">a.b+c@x.com</text>
        <text x="10" y="48" fontSize="11" fill="var(--text)">ab@x.com</text>
        <text className="norm" x="170" y="22" fontSize="11" fill="var(--primary)">→ abc@x.com</text>
        <text className="norm" x="170" y="48" fontSize="11" fill="var(--primary)">→ ab@x.com</text>
        <rect className="norm" x="10" y="64" width="260" height="30" rx="8" fill="var(--surface2)" stroke="var(--border)" />
        <text className="norm" x="140" y="83" textAnchor="middle" fontSize="11" fill="var(--text)">set size: 2 distinct</text>
      </svg>
      <p className="cap">Normalise each address to its delivery form, then count distinct results in a set.</p>
    </div>
  );
}
