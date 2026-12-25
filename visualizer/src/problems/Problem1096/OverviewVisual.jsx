export default function OverviewVisual() {
  return (
    <figure className="ov1096" aria-label="Expand a brace expression into distinct words, sorted">
      <style>{`
        .ov1096 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1096 .tree { display: flex; align-items: center; gap: 8px; font-family: ui-monospace, monospace; }
        .ov1096 .group { display: grid; gap: 4px; }
        .ov1096 .opt { padding: 2px 8px; border: 1px solid var(--border); border-radius: 6px; background: var(--surface2); animation: ov1096-hl 3s ease-in-out infinite; }
        .ov1096 .opt:nth-child(2) { animation-delay: 1.5s; }
        @keyframes ov1096-hl { 0%, 100% { border-color: var(--border) } 50% { border-color: var(--primary) } }
        .ov1096 .out { display: flex; flex-wrap: wrap; gap: 6px; font-family: ui-monospace, monospace; }
        .ov1096 .w { padding: 2px 6px; border-radius: 4px; background: var(--primary); color: var(--surface2); }
        .ov1096 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1096 .opt { animation: none } }
      `}</style>
      <div className="tree"><span>x</span><div className="group"><span className="opt">y</span><span className="opt">z</span></div><span>w</span></div>
      <div className="out"><span className="w">xyw</span><span className="w">xzw</span></div>
      <div className="note">every option multiplies the list; drop repeats and sort the final words</div>
    </figure>
  )
}
