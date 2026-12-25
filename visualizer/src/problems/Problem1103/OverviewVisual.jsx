export default function OverviewVisual() {
  const people = 3
  return (
    <figure className="ov1103" aria-label="Hand out candies in rounds with growing amounts until none are left">
      <style>{`
        .ov1103 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1103 .row { display: flex; gap: 10px; justify-content: center; }
        .ov1103 .p { width: 60px; display: grid; justify-items: center; gap: 4px; font-size: 12px; }
        .ov1103 .pile { width: 40px; height: 40px; border-radius: 50%; background: var(--primary); animation: ov1103-grow 4s ease-in-out infinite; }
        .ov1103 .p:nth-child(2) .pile { animation-delay: .6s; }
        .ov1103 .p:nth-child(3) .pile { animation-delay: 1.2s; }
        @keyframes ov1103-grow { 0%, 100% { transform: scale(.6); opacity: .5 } 50% { transform: scale(1); opacity: 1 } }
        .ov1103 .note { font-size: 12px; color: var(--text-dim); text-align: center; }
        @media (prefers-reduced-motion: reduce) { .ov1103 .pile { animation: none } }
      `}</style>
      <div className="row">{Array.from({ length: people }, (_, i) => (
        <div className="p" key={i}><span className="pile" /><span>person {i + 1}</span></div>
      ))}</div>
      <div className="note">round 1 gives 1, round 2 gives 2, and so on; the last round gives what is left</div>
    </figure>
  )
}
