export default function OverviewVisual() {
  return (
    <figure className="ov1181" aria-label="Join two phrases when the last word of one equals the first word of the other">
      <style>{`
        .ov1181 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1181 .ph { display: flex; gap: 4px; align-items: center; font-size: 13px; }
        .ov1181 .w { padding: 3px 8px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1181 .link { border-color: var(--primary); color: var(--primary); animation: ov1181-meet 3.6s ease-in-out infinite; }
        @keyframes ov1181-meet { 0%, 100% { transform: translateX(0) } 50% { transform: translateX(4px) } }
        .ov1181 .merged { padding: 4px 10px; border-radius: 8px; background: var(--primary); color: var(--surface2); font-size: 13px; }
        .ov1181 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1181 .link { animation: none } }
      `}</style>
      <div className="ph"><span className="w">writing</span><span className="w link">code</span></div>
      <div className="ph"><span className="w link">code</span><span className="w">rocks</span></div>
      <div className="merged">writing code rocks</div>
      <div className="note">the shared word is kept once; the merged phrases are returned in sorted order without repeats</div>
    </figure>
  )
}
