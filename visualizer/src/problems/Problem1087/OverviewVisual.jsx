export default function OverviewVisual() {
  return (
    <figure className="ov1087" aria-label="Expand a brace group into every combination, one option at a time">
      <style>{`
        .ov1087 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1087 .src { font-family: ui-monospace, monospace; font-size: 14px; }
        .ov1087 .opt { display: inline-block; padding: 0 4px; border-radius: 4px; animation: ov1087-pick 3s steps(2) infinite; color: var(--primary); }
        .ov1087 .out { display: flex; gap: 8px; }
        .ov1087 .r { font-family: ui-monospace, monospace; padding: 2px 6px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); animation: ov1087-in 3s ease-in-out infinite; }
        .ov1087 .r:nth-child(2) { animation-delay: 1s; }
        @keyframes ov1087-pick { 0% { background: transparent } 50% { background: var(--surface2) } }
        @keyframes ov1087-in { 0%, 100% { opacity: .4 } 40%, 60% { opacity: 1 } }
        .ov1087 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1087 .opt, .ov1087 .r { animation: none } }
      `}</style>
      <div className="src">a{'{'}<span className="opt">b</span>,<span className="opt">c</span>{'}'}d</div>
      <div className="out"><span className="r">abd</span><span className="r">acd</span></div>
      <div className="note">each group is a choice; combine the choices left to right and sort the result</div>
    </figure>
  )
}
