export default function OverviewVisual() {
  return (
    <div className="ov2949" role="img" aria-label="Running counts of vowels minus consonants show which substrings balance, for a long string">
      <style>{`
        .ov2949 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 12px; }
        .ov2949 .line { position: relative; width: 240px; height: 40px; border-bottom: 2px solid var(--border); }
        .ov2949 .pt { position: absolute; bottom: -5px; width: 9px; height: 9px; border-radius: 50%; background: var(--primary); animation: ov2949-b 4s ease-in-out infinite; }
        .ov2949 .zero { position: absolute; left: 0; right: 0; bottom: 12px; border-top: 1px dashed var(--text-dim); }
        .ov2949 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov2949-b { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-14px) } }
        @media (prefers-reduced-motion: reduce) { .ov2949 * { animation: none !important } }
      `}</style>
      <div className="line">
        <div className="zero" aria-hidden="true" />
        {[10, 60, 90, 140, 190].map((x, i) => <span key={i} className="pt" style={{ left: x, animationDelay: `${i * 0.3}s` }} />)}
      </div>
      <div className="info">equal counts = the running balance returns to the same level; long input</div>
    </div>
  )
}
