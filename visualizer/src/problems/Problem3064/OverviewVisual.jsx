export default function OverviewVisual() {
  const secret = 13
  const bits = secret.toString(2).padStart(4, '0')
  return (
    <div className="ov3064" role="img" aria-label="Ask a bit oracle one question per bit to recover a hidden number">
      <style>{`
        .ov3064 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 13px; }
        .ov3064 .row { display: flex; gap: 8px; align-items: center; }
        .ov3064 .q { padding: 6px 10px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-family: monospace; }
        .ov3064 .ans { font-weight: 700; color: var(--primary); animation: ov3064-a 3.2s ease-in-out infinite; }
        .ov3064 .info { color: var(--text-dim); font-size: 11px; }
        @keyframes ov3064-a { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3064 * { animation: none !important } }
      `}</style>
      {bits.split('').map((b, i) => (
        <div key={i} className="row">
          <span className="q">bit {3 - i} set?</span>
          <span className="ans">{b}</span>
        </div>
      ))}
      <div className="info">one yes/no question per bit rebuilds the hidden value</div>
    </div>
  )
}
