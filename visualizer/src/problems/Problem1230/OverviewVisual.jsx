export default function OverviewVisual() {
  const coins = [0.25, 0.75]
  return (
    <figure className="ov1230" aria-label="Find the probability of exactly a target number of heads when tossing coins with different chances">
      <style>{`
        .ov1230 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1230 .row { display: flex; gap: 14px; }
        .ov1230 .coin { display: grid; justify-items: center; gap: 4px; font-size: 12px; }
        .ov1230 .face { width: 40px; height: 40px; border-radius: 50%; background: var(--primary); color: var(--surface2); display: grid; place-items: center; font-weight: 700; animation: ov1230-flip 3.6s ease-in-out infinite; }
        .ov1230 .coin:nth-child(2) .face { animation-delay: .9s; }
        @keyframes ov1230-flip { 0%, 100% { transform: scaleX(1) } 50% { transform: scaleX(.2) } }
        .ov1230 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1230 .face { animation: none } }
      `}</style>
      <div className="row">{coins.map((p, i) => (
        <div className="coin" key={i}><span className="face">H</span><span>{p * 100}% heads</span></div>
      ))}</div>
      <div className="note">build the chance one coin at a time: a table of probabilities for 0, 1, 2 heads so far</div>
    </figure>
  )
}
