export default function OverviewVisual() {
  return (
    <figure className="ov1089" aria-label="Duplicate each zero in place and shift the rest right, keeping the length">
      <style>{`
        .ov1089 { margin: 0; display: grid; gap: 8px; color: var(--text); justify-items: start; }
        .ov1089 .row { display: flex; gap: 4px; }
        .ov1089 .c { width: 30px; height: 30px; display: grid; place-items: center; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); font-size: 13px; }
        .ov1089 .zero { color: var(--primary); border-color: var(--primary); }
        .ov1089 .shift { animation: ov1089-push 4s ease-in-out infinite; }
        @keyframes ov1089-push { 0%, 20% { transform: translateX(0) } 60%, 100% { transform: translateX(34px) } }
        .ov1089 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1089 .shift { animation: none } }
      `}</style>
      <div className="row"><span className="c">1</span><span className="c zero">0</span><span className="c">2</span><span className="c">3</span></div>
      <div className="row"><span className="c">1</span><span className="c zero">0</span><span className="c shift">0</span><span className="c shift">2</span></div>
      <div className="note">write from the right so the array stays the same length; drop what falls off the end</div>
    </figure>
  )
}
