export default function OverviewVisual() {
  const bag = ['a', 'b', 'c', 'a']
  const words = [['cat', true], ['dog', false]]
  return (
    <figure className="ov1160" aria-label="Keep only words spelled from the letters in the bag and add up their lengths">
      <style>{`
        .ov1160 { margin: 0; display: grid; gap: 10px; color: var(--text); }
        .ov1160 .bag { display: flex; gap: 4px; }
        .ov1160 .l { width: 24px; height: 24px; display: grid; place-items: center; border-radius: 6px; background: var(--surface2); border: 1px solid var(--border); font-size: 12px; }
        .ov1160 .words { display: flex; gap: 8px; }
        .ov1160 .w { padding: 4px 8px; border-radius: 6px; border: 1px solid var(--border); font-family: ui-monospace, monospace; font-size: 13px; }
        .ov1160 .w.ok { border-color: var(--primary); color: var(--primary); animation: ov1160-ok 3.4s ease-in-out infinite; }
        .ov1160 .w.no { opacity: .4; text-decoration: line-through; }
        @keyframes ov1160-ok { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-3px) } }
        .ov1160 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1160 .w.ok { animation: none } }
      `}</style>
      <div className="bag">{bag.map((c, i) => <span key={i} className="l">{c}</span>)}</div>
      <div className="words">{words.map(([w, ok]) => <span key={w} className={`w ${ok ? 'ok' : 'no'}`}>{w}</span>)}</div>
      <div className="note">each letter in the bag can be used once per word; add the lengths of the words that fit</div>
    </figure>
  )
}
