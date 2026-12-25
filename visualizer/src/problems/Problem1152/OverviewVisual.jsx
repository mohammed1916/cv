export default function OverviewVisual() {
  return (
    <figure className="ov1152" aria-label="Group visits by user in time order and count three-site sequences">
      <style>{`
        .ov1152 { margin: 0; display: grid; gap: 6px; color: var(--text); }
        .ov1152 .line { display: flex; align-items: center; gap: 6px; font-size: 12px; }
        .ov1152 .u { width: 36px; font-weight: 600; }
        .ov1152 .s { padding: 3px 8px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1152 .trip .s { border-color: var(--primary); color: var(--primary); animation: ov1152-step 3s ease-in-out infinite; }
        .ov1152 .trip .s:nth-child(4) { animation-delay: .5s; }
        .ov1152 .trip .s:nth-child(6) { animation-delay: 1s; }
        @keyframes ov1152-step { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1152 .arrow { color: var(--text-dim); }
        .ov1152 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1152 .trip .s { animation: none } }
      `}</style>
      <div className="line trip"><span className="u">u1</span><span className="s">home</span><span className="arrow">→</span><span className="s">shop</span><span className="arrow">→</span><span className="s">cart</span></div>
      <div className="line"><span className="u">u2</span><span className="s">home</span></div>
      <div className="note">sort each user's visits by time, then count every consecutive three-site pattern once per user</div>
    </figure>
  )
}
