export default function OverviewVisual() {
  return (
    <div className="ov-925" role="img" aria-label="A name and a typed string aligned by two markers; held characters repeat and both markers advance together">
      <style>{`
        .ov-925 { display: grid; gap: 8px; justify-items: center; color: var(--text); }
        .ov-925 .mk1 { animation: ov925-m 5s steps(4, end) infinite; }
        .ov-925 .mk2 { animation: ov925-m2 5s steps(4, end) infinite; }
        .ov-925 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov925-m { 0% { transform: translateX(0); } 100% { transform: translateX(120px); } }
        @keyframes ov925-m2 { 0% { transform: translateX(0); } 100% { transform: translateX(180px); } }
        @media (prefers-reduced-motion: reduce) { .ov-925 .mk1, .ov-925 .mk2 { animation: none; } }
      `}</style>
      <svg viewBox="0 0 280 100" width="100%" style={{ maxWidth: 340 }} aria-hidden="true">
        <text x="10" y="32" fontSize="12" fill="var(--text-dim)">name: a l e x</text>
        <text x="10" y="70" fontSize="12" fill="var(--text)">typed: a aa l e e x</text>
        <rect className="mk1" x="60" y="18" width="20" height="22" rx="3" fill="none" stroke="var(--primary)" strokeWidth="2" />
        <rect className="mk2" x="60" y="56" width="20" height="22" rx="3" fill="none" stroke="#b45309" strokeWidth="2" />
        <text x="140" y="94" textAnchor="middle" fontSize="11" fill="var(--text-dim)">a repeat is allowed only where the name was held</text>
      </svg>
      <p className="cap">Walk both strings together. A typed letter may repeat the current name letter, but never skip one.</p>
    </div>
  );
}
