export default function OverviewVisual() {
  return (
    <div className="ov-886" role="img" aria-label="People as nodes in two colours alternating along dislike links; a clash between same-colour neighbours is flagged">
      <style>{`
        .ov-886 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-886 .clash { animation: ov886-clash 3.2s ease-in-out infinite; }
        .ov-886 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov886-clash { 0%, 40% { opacity: 0; } 55%, 85% { opacity: 1; } 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-886 * { animation: none !important; } .ov-886 .clash { opacity: 1; } }
      `}</style>
      <svg viewBox="0 0 240 120" width="100%" style={{ maxWidth: 320 }} aria-hidden="true">
        <line x1="50" y1="30" x2="120" y2="30" stroke="var(--border)" strokeWidth="2" />
        <line x1="120" y1="30" x2="190" y2="30" stroke="var(--border)" strokeWidth="2" />
        <line x1="50" y1="30" x2="120" y2="90" stroke="var(--border)" strokeWidth="2" />
        <line x1="120" y1="90" x2="190" y2="30" stroke="var(--border)" strokeWidth="2" />
        <circle cx="50" cy="30" r="13" fill="var(--primary)" />
        <circle cx="120" cy="30" r="13" fill="#b45309" />
        <circle cx="190" cy="30" r="13" fill="var(--primary)" />
        <circle cx="120" cy="90" r="13" fill="#0f766e" />
        <text className="clash" x="120" y="112" textAnchor="middle" fontSize="11" fill="#b45309">odd cycle: impossible</text>
      </svg>
      <p className="cap">Colour each dislike link with opposite groups. If two rivals must share a group, the split fails.</p>
    </div>
  );
}
