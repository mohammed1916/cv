export default function OverviewVisual() {
  return (
    <div className="ov-936" role="img" aria-label="A stamp pressed over a target: working backwards, each window that matches the target is replaced by wildcards">
      <style>{`
        .ov-936 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-936 .stamp { animation: ov936-stamp 4.5s ease-in-out infinite; }
        .ov-936 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov936-stamp { 0%, 100% { opacity: 0.3; } 50%, 70% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-936 .stamp { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {'abcab'.split('').map((c, i) => (
          <g key={i}><rect x={14 + i * 40} y="40" width="34" height="30" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x={31 + i * 40} y="60" textAnchor="middle" fontSize="13" fill="var(--text)">{c}</text></g>
        ))}
        <rect className="stamp" x="14" y="12" width="74" height="22" rx="5" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="5 3" />
        <text x="140" y="92" textAnchor="middle" fontSize="11" fill="var(--text-dim)">reverse: un-stamp windows, wildcards mark the rest</text>
      </svg>
      <p className="cap">Work backwards: find a window matching the target with wildcards, clear it, and repeat.</p>
    </div>
  );
}
