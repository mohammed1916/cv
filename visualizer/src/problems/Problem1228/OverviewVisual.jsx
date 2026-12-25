export default function OverviewVisual() {
  const terms = [5, 7, 9, 11, 13, 15, 17]
  const missing = 11
  return (
    <figure className="ov1228" aria-label="In an arithmetic sequence with one missing term, find the gap using the first and last values">
      <style>{`
        .ov1228 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1228 .row { display: flex; gap: 6px; align-items: center; }
        .ov1228 .n { min-width: 30px; text-align: center; padding: 5px 6px; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1228 .gap { min-width: 30px; height: 30px; border: 2px dashed var(--primary); border-radius: 6px; animation: ov1228-blink 3.4s ease-in-out infinite; }
        @keyframes ov1228-blink { 0%, 100% { opacity: .4 } 50% { opacity: 1 } }
        .ov1228 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1228 .gap { animation: none } }
      `}</style>
      <div className="row">{terms.map(v => v === missing
        ? <span key={v} className="gap" />
        : <span key={v} className="n">{v}</span>)}</div>
      <div className="note">the step is the gap between the first and last values divided by the number of steps; the missing value sits one step from the neighbours</div>
    </figure>
  )
}
