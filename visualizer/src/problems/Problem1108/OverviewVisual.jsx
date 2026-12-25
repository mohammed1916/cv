export default function OverviewVisual() {
  const parts = ['192', '168', '0', '1']
  return (
    <figure className="ov1108" aria-label="Swap each dot in an address for the marker with brackets">
      <style>{`
        .ov1108 { margin: 0; display: grid; gap: 10px; color: var(--text); justify-items: start; }
        .ov1108 .addr { display: flex; align-items: center; font-family: ui-monospace, monospace; font-size: 16px; }
        .ov1108 .dot { display: inline-block; padding: 0 2px; color: var(--primary); animation: ov1108-wrap 3s ease-in-out infinite; }
        @keyframes ov1108-wrap { 0%, 100% { background: transparent } 50% { background: var(--surface2) } }
        .ov1108 .note { font-size: 12px; color: var(--text-dim); }
        @media (prefers-reduced-motion: reduce) { .ov1108 .dot { animation: none } }
      `}</style>
      <div className="addr">{parts.map((p, i) => (
        <span key={i}>{p}{i < parts.length - 1 && <span className="dot">[.]</span>}</span>
      ))}</div>
      <div className="note">every dot becomes three characters: an opening bracket, the dot, a closing bracket</div>
    </figure>
  )
}
