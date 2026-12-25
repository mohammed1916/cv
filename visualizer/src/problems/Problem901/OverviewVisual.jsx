export default function OverviewVisual() {
  return (
    <div className="ov-901" role="img" aria-label="A stack of earlier prices; each new quote pops every price it covers, and the span is the distance to the remaining top">
      <style>{`
        .ov-901 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-901 .pop { animation: ov901-pop 4s ease-in-out infinite; }
        .ov-901 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov901-pop { 0%, 30% { opacity: 1; transform: translateY(0); } 60%, 100% { opacity: 0.1; transform: translateY(-18px); } }
        @media (prefers-reduced-motion: reduce) { .ov-901 .pop { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 120" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        {[7, 5, 3].map((p, i) => (
          <g key={i} className={i === 2 ? 'pop' : ''}>
            <rect x="40" y={88 - i * 24} width="60" height="20" rx="4" fill="var(--surface2)" stroke="var(--border)" />
            <text x="70" y={102 - i * 24} textAnchor="middle" fontSize="11" fill="var(--text)">{p}</text>
          </g>
        ))}
        <rect x="150" y="62" width="60" height="22" rx="4" fill="var(--primary)" />
        <text x="180" y="77" textAnchor="middle" fontSize="11" fill="#fff">new 6</text>
        <text x="150" y="104" fontSize="11" fill="var(--text-dim)">span = days since the stack top</text>
      </svg>
      <p className="cap">Keep a stack of prices with their spans. Pop every older price the new quote covers, then add its span.</p>
    </div>
  );
}
