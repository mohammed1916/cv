export default function OverviewVisual() {
  return (
    <figure className="ov1088" aria-label="Rotate each digit and check that the result is a different valid number">
      <style>{`
        .ov1088 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1088 .row { display: flex; gap: 8px; align-items: center; }
        .ov1088 .d { width: 36px; height: 36px; display: grid; place-items: center; border-radius: 8px; border: 1px solid var(--border); background: var(--surface2); font-weight: 700; }
        .ov1088 .flip { animation: ov1088-turn 3.6s ease-in-out infinite; transform-origin: center; }
        .ov1088 .flip.b { animation-delay: .6s; }
        .ov1088 .ok { color: var(--primary); border-color: var(--primary); }
        @keyframes ov1088-turn { 0%, 100% { transform: rotate(0deg) } 50% { transform: rotate(180deg) } }
        .ov1088 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1088 .flip { animation: none } }
      `}</style>
      <div className="row"><span className="d flip">6</span><span>becomes</span><span className="d ok">9</span></div>
      <div className="row"><span className="d flip b">1</span><span>stays</span><span className="d ok">1</span></div>
      <div className="note">0, 1, 6, 8, 9 rotate to valid digits; a rotated number must differ from the original</div>
    </figure>
  )
}
