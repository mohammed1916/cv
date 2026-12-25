export default function OverviewVisual() {
  const s = 'a?b??'
  return (
    <div className="ov3081" role="img" aria-label="Fill each question mark with a letter so the total cost of the string is as small as possible">
      <style>{`
        .ov3081 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 15px; font-family: monospace; }
        .ov3081 .row { display: flex; gap: 4px; }
        .ov3081 .c { width: 24px; text-align: center; padding: 4px 0; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov3081 .q { border-color: var(--primary); color: var(--primary); font-weight: 700; animation: ov3081-q 2.8s ease-in-out infinite; }
        .ov3081 .info { color: var(--text-dim); font-size: 11px; font-family: inherit; }
        @keyframes ov3081-q { 0%, 100% { opacity: 0.4 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov3081 * { animation: none !important } }
      `}</style>
      <div className="row">
        {s.split('').map((c, i) => <div key={i} className={`c ${c === '?' ? 'q' : ''}`}>{c === '?' ? '?' : c}</div>)}
      </div>
      <div className="info">fill each ? with a letter; pick letters that keep the total cost lowest</div>
    </div>
  )
}
