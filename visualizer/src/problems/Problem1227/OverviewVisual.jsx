export default function OverviewVisual() {
  const seats = ['1', '2', '3', '4']
  return (
    <figure className="ov1227" aria-label="The first passenger sits at random; each later passenger takes their own seat if free, otherwise a random one">
      <style>{`
        .ov1227 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1227 .row { display: flex; gap: 6px; }
        .ov1227 .s { width: 40px; height: 34px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1227 .last { border-color: var(--primary); color: var(--primary); animation: ov1227-wobble 4s ease-in-out infinite; }
        @keyframes ov1227-wobble { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(3px) } }
        .ov1227 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1227 .last { animation: none } }
      `}</style>
      <div className="row">{seats.map((s, i) => <span key={s} className={`s${i === seats.length - 1 ? ' last' : ''}`}>seat {s}</span>)}</div>
      <div className="note">the answer is one half for any group above one passenger: the last passenger gets their own seat with probability 1/2</div>
    </figure>
  )
}
