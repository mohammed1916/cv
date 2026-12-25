export default function OverviewVisual() {
  const signs = ['+ + ', '+ - ', '- + ', '- - ']
  return (
    <figure className="ov1131" aria-label="Try four sign patterns on the two arrays and keep the largest total">
      <style>{`
        .ov1131 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1131 .row { display: grid; grid-template-columns: 90px 1fr; align-items: center; gap: 8px; font-size: 13px; }
        .ov1131 .sg { font-family: ui-monospace, monospace; }
        .ov1131 .track { height: 10px; background: var(--surface2); border-radius: 5px; overflow: hidden; }
        .ov1131 .fill { height: 100%; background: var(--primary); transform-origin: left; animation: ov1131-grow 4s ease-in-out infinite; }
        .ov1131 .row:nth-child(3) .fill { animation-delay: .3s; }
        @keyframes ov1131-grow { 0%, 100% { transform: scaleX(.4) } 50% { transform: scaleX(1) } }
        .ov1131 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1131 .fill { animation: none } }
      `}</style>
      {signs.map((s, i) => (
        <div className="row" key={s}><span className="sg">{s}</span><div className="track"><div className="fill" style={{ width: `${40 + i * 15}%` }} /></div></div>
      ))}
      <div className="note">each sign pattern gives a total; the answer is the best of the four</div>
    </figure>
  )
}
