export default function OverviewVisual() {
  const stacks = [[1, 2], [3], []]
  const cap = 2
  return (
    <figure className="ov1172" aria-label="A set of stacks with fixed capacity: push goes to the leftmost stack with room, and pop can target one stack">
      <style>{`
        .ov1172 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1172 .set { display: flex; gap: 10px; align-items: flex-end; }
        .ov1172 .stk { display: grid; gap: 3px; justify-items: center; font-size: 11px; color: var(--text-dim); }
        .ov1172 .slots { display: flex; flex-direction: column-reverse; gap: 3px; border: 2px solid var(--border); border-top: none; padding: 3px; width: 34px; }
        .ov1172 .slot { height: 22px; border-radius: 4px; background: var(--surface2); border: 1px solid var(--border); display: grid; place-items: center; color: var(--text); }
        .ov1172 .slot.top { border-color: var(--primary); animation: ov1172-push 3.4s ease-in-out infinite; }
        @keyframes ov1172-push { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .ov1172 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1172 .slot.top { animation: none } }
      `}</style>
      <div className="set">{stacks.map((s, i) => (
        <div className="stk" key={i}>
          <div className="slots">{Array.from({ length: cap }, (_, j) => (
            <span key={j} className={`slot${j === s.length - 1 ? ' top' : ''}`}>{s[j] ?? ''}</span>
          ))}</div>
          <span>stack {i}</span>
        </div>
      ))}</div>
      <div className="note">each stack holds up to the capacity; a push fills the leftmost stack that still has room</div>
    </figure>
  )
}
