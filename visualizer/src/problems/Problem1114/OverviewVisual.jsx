export default function OverviewVisual() {
  const threads = [{ n: 'Thread 3', w: 'third' }, { n: 'Thread 1', w: 'first' }, { n: 'Thread 2', w: 'second' }]
  return (
    <figure className="ov1114" aria-label="Three threads start in any order but must print first, second, third">
      <style>{`
        .ov1114 { margin: 0; display: grid; gap: 8px; color: var(--text); }
        .ov1114 .lane { display: flex; align-items: center; gap: 10px; font-size: 13px; }
        .ov1114 .tag { width: 80px; color: var(--text-dim); }
        .ov1114 .word { padding: 4px 10px; border-radius: 6px; border: 1px solid var(--border); background: var(--surface2); }
        .ov1114 .word.go { border-color: var(--primary); color: var(--primary); animation: ov1114-wait 4.5s ease-in-out infinite; }
        @keyframes ov1114-wait { 0%, 25% { opacity: .35 } 40%, 100% { opacity: 1 } }
        .ov1114 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1114 .word.go { animation: none } }
      `}</style>
      {threads.map((t, i) => <div className="lane" key={t.n}><span className="tag">{t.n}</span><span className={`word${i === 1 ? ' go' : ''}`}>{t.w}</span></div>)}
      <div className="note">each thread waits for the step before it to finish, however they start</div>
    </figure>
  )
}
