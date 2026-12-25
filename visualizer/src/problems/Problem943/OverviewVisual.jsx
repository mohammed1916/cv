export default function OverviewVisual() {
  return (
    <div className="ov-943" role="img" aria-label="Words link into one string by their overlaps; the best order keeps the most shared letters between neighbours">
      <style>{`
        .ov-943 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-943 .ov1 { animation: ov943-o 4s ease-in-out infinite; }
        .ov-943 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov943-o { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-943 .ov1 { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <rect x="14" y="24" width="90" height="24" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="59" y="40" textAnchor="middle" fontSize="11" fill="var(--text)">abcd</text>
        <rect x="84" y="54" width="90" height="24" rx="5" fill="var(--surface2)" stroke="var(--border)" /><text x="129" y="70" textAnchor="middle" fontSize="11" fill="var(--text)">cdef</text>
        <rect className="ov1" x="84" y="24" width="20" height="24" rx="3" fill="var(--primary)" />
        <text x="200" y="40" fontSize="11" fill="var(--primary)">overlap “cd”</text>
        <text x="14" y="94" fontSize="11" fill="var(--text-dim)">superstring: abcdef</text>
      </svg>
      <p className="cap">Pick an order that maximises each overlap between neighbours, then join the words along those overlaps.</p>
    </div>
  );
}
