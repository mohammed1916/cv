export default function OverviewVisual() {
  const calories = [3, 1, 4, 2, 5, 6]
  const k = 3
  return (
    <figure className="ov1176" aria-label="Slide a window of k days over calorie counts and score each window against two limits">
      <style>{`
        .ov1176 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1176 .strip { position: relative; display: flex; gap: 4px; padding: 6px 0; }
        .ov1176 .d { width: 32px; height: 32px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1176 .win { position: absolute; top: 0; bottom: 0; left: 0; border: 2px dashed var(--primary); border-radius: 8px; animation: ov1176-slide 5s steps(3) infinite; }
        @keyframes ov1176-slide { 0% { transform: translateX(0) } 33% { transform: translateX(36px) } 66%, 100% { transform: translateX(72px) } }
        .ov1176 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1176 .win { animation: none } }
      `}</style>
      <div className="strip"><span className="win" style={{ width: k * 36 - 4 }} />{calories.map((c, i) => <span key={i} className="d">{c}</span>)}</div>
      <div className="note">each window of {k} days adds up; add a point for going over the upper limit and take one off for going under the lower</div>
    </figure>
  )
}
