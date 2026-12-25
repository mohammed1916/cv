export default function OverviewVisual() {
  return (
    <figure className="ov1077" aria-label="For each project, keep the employees with the highest experience">
      <style>{`
        .ov1077 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1077 .proj { display: flex; align-items: center; gap: 6px; }
        .ov1077 .name { font-weight: 600; width: 36px; }
        .ov1077 .p { padding: 4px 8px; border-radius: 999px; border: 1px solid var(--border); background: var(--surface2); font-size: 12px; opacity: .5; animation: ov1077-keep 4s ease-in-out infinite; }
        .ov1077 .p.best { animation-delay: .4s; }
        .ov1077 .p.best { border-color: var(--primary); color: var(--primary); }
        @keyframes ov1077-keep { 0%, 100% { opacity: .45 } 50% { opacity: 1 } }
        @media (prefers-reduced-motion: reduce) { .ov1077 .p { animation: none } }
      `}</style>
      <div className="proj"><span className="name">P1</span><span className="p">Ana 9y</span><span className="p best">Ben 12y</span><span className="p">Cy 4y</span></div>
      <div className="proj"><span className="name">P2</span><span className="p best">Dee 7y</span><span className="p best">Eli 7y</span></div>
      <div style={{ fontSize: 12, color: 'var(--text-dim)' }}>a project can keep more than one person on a tie</div>
    </figure>
  )
}
