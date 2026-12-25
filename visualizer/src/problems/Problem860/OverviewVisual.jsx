export default function OverviewVisual() {
  return (
    <div className="ov-860" role="img" aria-label="Customers pay with a 5, 10 or 20 bill and the till gives change from its $5 and $10 stacks">
      <style>{`
        .ov-860 { display: grid; gap: 10px; justify-items: center; color: var(--text); }
        .ov-860 .bill { animation: ov860-pay 4.8s ease-in-out infinite; opacity: 0; }
        .ov-860 .b2 { animation-delay: 1.6s; }
        .ov-860 .b3 { animation-delay: 3.2s; }
        .ov-860 .coin { animation: ov860-give 4.8s ease-in-out infinite; opacity: 0; }
        .ov-860 .c2 { animation-delay: 2.4s; }
        .ov-860 .cap { font-size: 0.85rem; color: var(--text-dim); margin: 0; }
        @keyframes ov860-pay { 0% { transform: translateX(40px); opacity: 0; } 15% { opacity: 1; transform: translateX(0); } 45% { opacity: 1; } 60%, 100% { opacity: 0; transform: translateX(-40px); } }
        @keyframes ov860-give { 0%, 30% { opacity: 0; transform: translateY(-14px); } 45%, 85% { opacity: 1; transform: translateY(0); } 100% { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) { .ov-860 * { animation: none !important; opacity: 1 !important; } }
      `}</style>
      <svg viewBox="0 0 320 130" width="100%" style={{ maxWidth: 360 }} aria-hidden="true">
        <rect x="8" y="30" width="110" height="80" rx="10" fill="var(--surface2)" stroke="var(--border)" />
        <text x="63" y="22" textAnchor="middle" fontSize="11" fill="var(--text-dim)">customer pays</text>
        <rect className="bill b1" x="26" y="52" width="74" height="30" rx="4" fill="var(--primary)" />
        <rect className="bill b2" x="26" y="52" width="74" height="30" rx="4" fill="#0f766e" />
        <rect className="bill b3" x="26" y="52" width="74" height="30" rx="4" fill="#b45309" />
        <text x="63" y="71" textAnchor="middle" fontSize="12" fill="#fff">$5 / $10 / $20</text>
        <rect x="160" y="30" width="150" height="80" rx="10" fill="var(--surface2)" stroke="var(--border)" />
        <text x="235" y="22" textAnchor="middle" fontSize="11" fill="var(--text-dim)">till</text>
        <rect className="coin c1" x="190" y="48" width="36" height="12" rx="3" fill="var(--primary)" />
        <rect className="coin c2" x="190" y="66" width="36" height="12" rx="3" fill="var(--primary)" />
        <text x="250" y="60" fontSize="11" fill="var(--text)">$5 spare</text>
        <text x="250" y="84" fontSize="11" fill="var(--text)">$10 spare</text>
      </svg>
      <p className="cap">Exact change only: a $10 is paid back with one $5 bill.</p>
    </div>
  );
}
