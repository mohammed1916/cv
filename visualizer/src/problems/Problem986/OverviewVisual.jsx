export default function OverviewVisual() {
  return (
    <div className="ov-986" role="img" aria-label="Two lists of closed ranges; a pointer walks both and each overlap is kept as a new range">
      <style>{`
        .ov-986 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-986 .ov1 { animation: ov986-o 4s ease-in-out infinite; }
        .ov-986 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov986-o { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-986 .ov1 { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <rect x="14" y="20" width="100" height="18" rx="5" fill="var(--surface2)" stroke="var(--border)" /><rect x="120" y="20" width="130" height="18" rx="5" fill="var(--surface2)" stroke="var(--border)" />
        <rect x="14" y="52" width="60" height="18" rx="5" fill="var(--surface2)" stroke="var(--border)" /><rect x="86" y="52" width="120" height="18" rx="5" fill="var(--surface2)" stroke="var(--border)" />
        <rect className="ov1" x="120" y="76" width="50" height="16" rx="4" fill="var(--primary)" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">overlap of two ranges kept</text>
      </svg>
      <p className="cap">Advance whichever interval ends first; each overlap is the max of starts to the min of ends.</p>
    </div>
  );
}
