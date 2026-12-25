export default function OverviewVisual() {
  return (
    <figure className="ov1106" aria-label="Evaluate a boolean expression by reducing the innermost parentheses first">
      <style>{`
        .ov1106 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1106 .expr { display: flex; gap: 8px; align-items: center; font-family: ui-monospace, monospace; }
        .ov1106 .v { padding: 2px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1106 .inner { border: 1px dashed var(--primary); border-radius: 8px; padding: 2px 6px; animation: ov1106-collapse 4s ease-in-out infinite; }
        @keyframes ov1106-collapse { 0%, 30% { opacity: 1 } 60%, 100% { opacity: .35 } }
        .ov1106 .res { color: var(--primary); font-weight: 700; animation: ov1106-show 4s ease-in-out infinite; }
        @keyframes ov1106-show { 0%, 50% { opacity: 0 } 70%, 100% { opacity: 1 } }
        .ov1106 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1106 .inner, .ov1106 .res { animation: none } }
      `}</style>
      <div className="expr"><span className="v">T</span><span>and</span><span className="inner"><span className="v">F</span> or <span className="v">T</span></span></div>
      <div className="res">the inside is true, so the whole thing is T</div>
      <div className="note">inner parentheses collapse to one value; then apply not, and, or in order</div>
    </figure>
  )
}
