export default function OverviewVisual() {
  const lanes = [0, 1, 2]
  return (
    <figure className="ov1242" aria-label="Crawl pages concurrently from a start page, keeping only pages on the start host and visiting each once">
      <style>{`
        .ov1242 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1242 .lanes { display: flex; gap: 14px; }
        .ov1242 .lane { display: grid; gap: 4px; justify-items: center; font-size: 11px; color: var(--text-dim); }
        .ov1242 .pg { width: 56px; height: 26px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); display: grid; place-items: center; }
        .ov1242 .busy { border-color: var(--primary); animation: ov1242-fetch 2.8s linear infinite; }
        .ov1242 .busy.b { animation-delay: .9s; }
        @keyframes ov1242-fetch { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1242 .seen { font-size: 12px; color: var(--primary); }
        .ov1242 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1242 .busy { animation: none } }
      `}</style>
      <div className="lanes">{lanes.map(l => (
        <div className="lane" key={l}><span>worker {l + 1}</span><span className={`pg busy${l === 1 ? ' b' : ''}`}>page</span></div>
      ))}</div>
      <div className="seen">a visited set stops any page from being fetched twice</div>
      <div className="note">workers fetch in parallel; new links from each page join the queue if they stay on the same host</div>
    </figure>
  )
}
