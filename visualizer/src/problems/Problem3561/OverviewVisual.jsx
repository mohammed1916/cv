export default function OverviewVisual() {
  return (
    <figure className="p3561-wrap" aria-label="String with neighbour letters. Remove adjacent consecutive pairs.">
      <style>{".p3561-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3561-wrap p{margin:4px 0;font-size:.9rem}\n.p3561-in{color:var(--text-dim)}\n.p3561-act{font-weight:600}\n.p3561-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3561-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3561-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3561-wrap *{animation:none!important}}\n.p3561-p{fill:var(--surface2);stroke:var(--primary);animation:p3561-bob 3.6s ease-in-out infinite}\n@keyframes p3561-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <g key="0"><rect className="p3561-p" x="22" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.0s' }} /><text className="p3561-t" x="55" y="72">{"a"}</text></g>
        <g key="1"><rect className="p3561-p" x="99" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.4s' }} /><text className="p3561-t" x="132" y="72">{"b"}</text></g>
        <g key="2"><rect className="p3561-p" x="176" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.8s' }} /><text className="p3561-t" x="209" y="72">{"c"}</text></g>
        <g key="3"><rect className="p3561-p" x="253" y="50" width="66" height="44" rx="8" style={{ animationDelay: '1.2s' }} /><text className="p3561-t" x="286" y="72">{"d"}</text></g>
      </svg>
      <figcaption>
        <p className="p3561-in">{"String with neighbour letters"}</p>
        <p className="p3561-act">{"Remove adjacent consecutive pairs"}</p>
        <span className="p3561-goal">{"Remaining string"}</span>
      </figcaption>
    </figure>
  )
}
