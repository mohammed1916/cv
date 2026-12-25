export default function OverviewVisual() {
  return (
    <div className="ov-921" role="img" aria-label="Brackets read left to right: open brackets push onto a stack, and a close bracket with nothing to match counts as a needed insertion">
      <style>{`
        .ov-921 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-921 .push { animation: ov921-push 4s ease-in-out infinite; }
        .ov-921 .add { animation: ov921-add 4s ease-in-out infinite; }
        .ov-921 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov921-push { 0%, 10% { opacity: 0.2; } 30%, 100% { opacity: 1; } }
        @keyframes ov921-add { 0%, 60% { opacity: 0.2; } 80%, 100% { opacity: 1; } }
        @media (prefers-reduced-motion: reduce) { .ov-921 * { animation: none !important; } }
      `}</style>
      <svg viewBox="0 0 280 110" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {['(', '(', ')', ')', ')'].map((b, i) => <text key={i} x={18 + i * 22} y="30" fontSize="18" fill="var(--text)">{b}</text>)}
        <rect className="push" x="30" y="60" width="18" height="30" rx="3" fill="var(--primary)" />
        <rect className="push" x="52" y="60" width="18" height="30" rx="3" fill="var(--primary)" />
        <text className="add" x="150" y="84" fontSize="12" fill="#b45309">+1 needed</text>
        <text x="10" y="106" fontSize="10" fill="var(--text-dim)">stack of unmatched opens (left), needed inserts (right)</text>
      </svg>
      <p className="cap">Each unmatched closing bracket costs one insertion; unmatched opens left on the stack cost one each too.</p>
    </div>
  );
}
