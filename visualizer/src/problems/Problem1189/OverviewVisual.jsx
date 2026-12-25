export default function OverviewVisual() {
  const letters = 'bnaloo'.split('')
  const need = ['b', 'a', 'l', 'l', 'o', 'o', 'n']
  return (
    <figure className="ov1189" aria-label="Count how many complete copies of a word can be built from the available letters">
      <style>{`
        .ov1189 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1189 .row { display: flex; gap: 3px; }
        .ov1189 .l { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1189 .word { font-family: ui-monospace, monospace; letter-spacing: .25em; color: var(--primary); animation: ov1189-show 3.6s ease-in-out infinite; }
        @keyframes ov1189-show { 0%, 100% { opacity: .5 } 50% { opacity: 1 } }
        .ov1189 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1189 .word { animation: none } }
      `}</style>
      <div className="row">{letters.map((c, i) => <span key={i} className="l">{c}</span>)}</div>
      <div className="word">{need.join('')}</div>
      <div className="note">one copy needs b, a, two l, two o and n; the scarcest letter relative to that need limits the count</div>
    </figure>
  )
}
