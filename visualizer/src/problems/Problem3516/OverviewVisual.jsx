export default function OverviewVisual() {
  return (
    <figure className="p3516-wrap" aria-label="Three people at positions. Compare distances to target.">
      <style>{".p3516-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3516-wrap p{margin:4px 0;font-size:.9rem}\n.p3516-in{color:var(--text-dim)}\n.p3516-act{font-weight:600}\n.p3516-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3516-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3516-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3516-wrap *{animation:none!important}}\n.p3516-n{fill:var(--surface2);stroke:var(--border)}\n.p3516-e{fill:none;stroke:var(--primary);stroke-width:2.5;stroke-dasharray:1;stroke-dashoffset:1;animation:p3516-draw 4.5s linear infinite}\n@keyframes p3516-draw{0%{stroke-dashoffset:1}40%,100%{stroke-dashoffset:0}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <line className="p3516-e" pathLength="1" style={{ animationDelay: '0.0s' }} x1="170.0" y1="22.0" x2="225.2" y2="62.1" />
        <line className="p3516-e" pathLength="1" style={{ animationDelay: '0.5s' }} x1="225.2" y1="62.1" x2="204.1" y2="126.9" />
        <line className="p3516-e" pathLength="1" style={{ animationDelay: '1.0s' }} x1="204.1" y1="126.9" x2="135.9" y2="126.9" />
        <line className="p3516-e" pathLength="1" style={{ animationDelay: '1.5s' }} x1="135.9" y1="126.9" x2="114.8" y2="62.1" />
        <line className="p3516-e" pathLength="1" style={{ animationDelay: '2.0s' }} x1="114.8" y1="62.1" x2="170.0" y2="22.0" />
        <line className="p3516-e" pathLength="1" style={{ animationDelay: '2.5s' }} x1="170.0" y1="22.0" x2="204.1" y2="126.9" />
        <g key="0"><circle className="p3516-n" cx="170.0" cy="22.0" r="17" /><text className="p3516-t" x="170.0" y="22.0">{"A"}</text></g>
        <g key="1"><circle className="p3516-n" cx="225.2" cy="62.1" r="17" /><text className="p3516-t" x="225.2" y="62.1">{"B"}</text></g>
        <g key="2"><circle className="p3516-n" cx="204.1" cy="126.9" r="17" /><text className="p3516-t" x="204.1" y="126.9">{"C"}</text></g>
        <g key="3"><circle className="p3516-n" cx="135.9" cy="126.9" r="17" /><text className="p3516-t" x="135.9" y="126.9">{"A"}</text></g>
        <g key="4"><circle className="p3516-n" cx="114.8" cy="62.1" r="17" /><text className="p3516-t" x="114.8" y="62.1">{"B"}</text></g>
      </svg>
      <figcaption>
        <p className="p3516-in">{"Three people at positions"}</p>
        <p className="p3516-act">{"Compare distances to target"}</p>
        <span className="p3516-goal">{"Closest person"}</span>
      </figcaption>
    </figure>
  )
}
