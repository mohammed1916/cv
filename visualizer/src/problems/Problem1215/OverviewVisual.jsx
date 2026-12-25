export default function OverviewVisual() {
  const good = ['5', '6', '7']
  const bad = ['5', '8', '2']
  return (
    <figure className="ov1215" aria-label="Count numbers in a range whose neighbouring digits differ by exactly one">
      <style>{`
        .ov1215 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1215 .row { display: flex; gap: 6px; align-items: center; }
        .ov1215 .d { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 50%; background: var(--surface2); border: 1px solid var(--border); font-size: 13px; }
        .ov1215 .ok .d { border-color: var(--primary); color: var(--primary); animation: ov1215-step 3.4s ease-in-out infinite; }
        .ov1215 .ok .d:nth-child(3) { animation-delay: .5s; }
        .ov1215 .ok .d:nth-child(5) { animation-delay: 1s; }
        .ov1215 .bad { opacity: .35; }
        @keyframes ov1215-step { 0%, 100% { transform: scale(1) } 50% { transform: scale(1.1) } }
        .ov1215 .tag { font-size: 12px; color: var(--text-dim); width: 60px; }
        .ov1215 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1215 .ok .d { animation: none } }
      `}</style>
      <div className="row ok"><span className="tag">steps</span>{good.map((d, i) => <span key={i} className="d">{d}</span>)}</div>
      <div className="row bad"><span className="tag">jumps</span>{bad.map((d, i) => <span key={i} className="d">{d}</span>)}</div>
      <div className="note">each digit must be one more or one less than the digit before it</div>
    </figure>
  )
}
