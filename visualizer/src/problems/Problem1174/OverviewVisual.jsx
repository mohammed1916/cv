export default function OverviewVisual() {
  const people = [['C1', true], ['C2', false], ['C3', true], ['C4', true]]
  return (
    <figure className="ov1174" aria-label="Share of customers whose first order was an immediate delivery">
      <style>{`
        .ov1174 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: center; }
        .ov1174 .grid { display: grid; grid-template-columns: repeat(4, 44px); gap: 8px; }
        .ov1174 .p { display: grid; place-items: center; gap: 2px; padding: 6px 0; border-radius: 8px; background: var(--surface2); border: 1px solid var(--border); font-size: 11px; }
        .ov1174 .p.yes { border-color: var(--primary); color: var(--primary); animation: ov1174-bob 3.6s ease-in-out infinite; }
        .ov1174 .p.yes:nth-child(3) { animation-delay: .9s; }
        @keyframes ov1174-bob { 0%, 100% { transform: translateY(0) } 50% { transform: translateY(-4px) } }
        .ov1174 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1174 .p.yes { animation: none } }
      `}</style>
      <div className="grid">{people.map(([c, imm]) => <span key={c} className={`p${imm ? ' yes' : ''}`}>{c}<span>{imm ? 'now' : 'later'}</span></span>)}</div>
      <div className="note">count customers by their first order only; the percentage uses all customers</div>
    </figure>
  )
}
