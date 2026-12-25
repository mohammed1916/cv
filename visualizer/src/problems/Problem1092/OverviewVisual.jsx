export default function OverviewVisual() {
  return (
    <figure className="ov1092" aria-label="Merge two strings so each keeps its letters in order, sharing matching letters">
      <style>{`
        .ov1092 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1092 .word { display: flex; gap: 4px; font-family: ui-monospace, monospace; }
        .ov1092 .ch { width: 22px; height: 24px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); }
        .ov1092 .shared { border-color: var(--primary); color: var(--primary); animation: ov1092-glow 3s ease-in-out infinite; }
        .ov1092 .out { display: flex; gap: 4px; font-family: ui-monospace, monospace; }
        @keyframes ov1092-glow { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1092 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1092 .shared { animation: none } }
      `}</style>
      <div className="word"><span className="ch">a</span><span className="ch shared">b</span><span className="ch">c</span></div>
      <div className="word"><span className="ch shared">b</span><span className="ch">d</span></div>
      <div className="out"><span className="ch">a</span><span className="ch shared">b</span><span className="ch">c</span><span className="ch">d</span></div>
      <div className="note">shared letters are reused; the shortest string keeps both orders</div>
    </figure>
  )
}
