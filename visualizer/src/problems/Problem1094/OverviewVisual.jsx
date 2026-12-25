export default function OverviewVisual() {
  return (
    <figure className="ov1094" aria-label="Track passengers in a car with fixed capacity through pick-up and drop-off stops">
      <style>{`
        .ov1094 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1094 .stops { display: flex; justify-content: space-between; font-size: 12px; color: var(--text-dim); }
        .ov1094 .car { display: flex; gap: 4px; padding: 8px; border: 2px solid var(--border); border-radius: 10px; min-height: 36px; }
        .ov1094 .p { width: 22px; height: 22px; border-radius: 50%; background: var(--primary); animation: ov1094-board 4s ease-in-out infinite; }
        .ov1094 .p:nth-child(2) { animation-delay: .8s; }
        @keyframes ov1094-board { 0%, 100% { opacity: 0; transform: scale(.6) } 30%, 70% { opacity: 1; transform: scale(1) } }
        .ov1094 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1094 .p { animation: none } }
      `}</style>
      <div className="stops"><span>stop 1</span><span>stop 2</span><span>stop 3</span></div>
      <div className="car"><span className="p" /><span className="p" /></div>
      <div className="note">people board and leave at their stops; the load must never exceed the capacity</div>
    </figure>
  )
}
