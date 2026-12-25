export default function OverviewVisual() {
  return (
    <figure className="p3602-wrap" aria-label="Number n. Convert square and cube.">
      <style>{".p3602-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3602-wrap p{margin:4px 0;font-size:.9rem}\n.p3602-in{color:var(--text-dim)}\n.p3602-act{font-weight:600}\n.p3602-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3602-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3602-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3602-wrap *{animation:none!important}}\n.p3602-p{fill:var(--surface2);stroke:var(--primary);animation:p3602-bob 3.6s ease-in-out infinite}\n@keyframes p3602-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <g key="0"><rect className="p3602-p" x="22" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.0s' }} /><text className="p3602-t" x="55" y="72">{"hex"}</text></g>
        <g key="1"><rect className="p3602-p" x="99" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.4s' }} /><text className="p3602-t" x="132" y="72">{"base36"}</text></g>
        <g key="2"><rect className="p3602-p" x="176" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.8s' }} /><text className="p3602-t" x="209" y="72">{"n"}</text></g>
        <g key="3"><rect className="p3602-p" x="253" y="50" width="66" height="44" rx="8" style={{ animationDelay: '1.2s' }} /><text className="p3602-t" x="286" y="72">{"hex"}</text></g>
      </svg>
      <figcaption>
        <p className="p3602-in">{"Number n"}</p>
        <p className="p3602-act">{"Convert square and cube"}</p>
        <span className="p3602-goal">{"Joined string"}</span>
      </figcaption>
    </figure>
  )
}
