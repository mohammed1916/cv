export default function OverviewVisual() {
  const a = '1 0 1 1'
  const b = '0 0 1 0'
  return (
    <div className="ov2896" role="img" aria-label="Mismatched bits are fixed by flips, with a cheap option for pairs and a costly option for single bits">
      <style>{`
        .ov2896 { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 12px 0; color: var(--text); font-size: 14px; font-variant-numeric: tabular-nums; }
        .ov2896 .str { letter-spacing: 6px; }
        .ov2896 .bad { color: #dc2626; font-weight: 700; animation: ov2896-blink 2.4s ease-in-out infinite; }
        .ov2896 .opt { display: flex; gap: 12px; font-size: 12px; color: var(--text-dim); }
        .ov2896 .opt b { color: var(--primary); }
        @keyframes ov2896-blink { 0%, 100% { opacity: 1 } 50% { opacity: 0.3 } }
        @media (prefers-reduced-motion: reduce) { .ov2896 * { animation: none !important } }
      `}</style>
      <div className="str">{a}</div>
      <div className="str">{b}</div>
      <div className="str">
        {a.split(' ').map((c, i) => <span key={i} className={c !== b.split(' ')[i] ? 'bad' : ''}>{c !== b.split(' ')[i] ? 'x' : '·'}</span>)}
      </div>
      <div className="opt"><span>flip a pair: <b>cost A</b></span><span>flip one bit: <b>cost B</b></span></div>
    </div>
  )
}
