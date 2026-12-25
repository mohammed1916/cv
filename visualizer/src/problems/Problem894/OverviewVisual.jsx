export default function OverviewVisual() {
  return (
    <div className="ov-894" role="img" aria-label="Full binary trees built from smaller trees: each node has zero or two children, and every size is grown from smaller ones">
      <style>{`
        .ov-894 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-894 .grow { opacity: 0; animation: ov894-grow 5s ease-in-out infinite; }
        .ov-894 .g2 { animation-delay: 1.6s; } .ov-894 .g3 { animation-delay: 3.2s; }
        .ov-894 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov894-grow { 0%, 10% { opacity: 0; } 25%, 60% { opacity: 1; } 80%, 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-894 * { animation: none !important; } .ov-894 .grow { opacity: 1; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <g className="grow">
          <circle cx="50" cy="20" r="9" fill="var(--primary)" />
          <circle cx="32" cy="60" r="7" fill="var(--surface2)" stroke="var(--border)" />
          <circle cx="68" cy="60" r="7" fill="var(--surface2)" stroke="var(--border)" />
          <line x1="50" y1="20" x2="32" y2="60" stroke="var(--border)" /><line x1="50" y1="20" x2="68" y2="60" stroke="var(--border)" />
        </g>
        <g className="grow g2">
          <circle cx="140" cy="20" r="9" fill="var(--primary)" />
          <circle cx="118" cy="60" r="7" fill="var(--surface2)" stroke="var(--border)" />
          <circle cx="162" cy="60" r="7" fill="var(--surface2)" stroke="var(--border)" />
          <circle cx="162" cy="92" r="7" fill="var(--surface2)" stroke="var(--border)" />
          <circle cx="206" cy="92" r="7" fill="var(--surface2)" stroke="var(--border)" />
          <line x1="140" y1="20" x2="118" y2="60" stroke="var(--border)" /><line x1="140" y1="20" x2="162" y2="60" stroke="var(--border)" />
          <line x1="162" y1="60" x2="162" y2="92" stroke="var(--border)" /><line x1="162" y1="60" x2="206" y2="92" stroke="var(--border)" />
        </g>
        <text x="140" y="108" textAnchor="middle" fontSize="11" fill="var(--text-dim)">each root takes a left and a right full subtree</text>
      </svg>
      <p className="cap">Pick a size for the left subtree and the right; combine every pairing of smaller full trees.</p>
    </div>
  );
}
