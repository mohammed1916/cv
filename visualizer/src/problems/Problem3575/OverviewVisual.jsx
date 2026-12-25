export default function OverviewVisual() {
  return (
    <figure className="p3575-wrap" aria-label="Rooted tree with values. Pick connected distinct digits.">
      <style>{".p3575-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3575-wrap p{margin:4px 0;font-size:.9rem}\n.p3575-in{color:var(--text-dim)}\n.p3575-act{font-weight:600}\n.p3575-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3575-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3575-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3575-wrap *{animation:none!important}}\n.p3575-n{stroke:var(--border);fill:var(--surface2);animation:p3575-pulse 4.2s ease-in-out infinite}\n.p3575-e{stroke:var(--border);stroke-width:2}\n@keyframes p3575-pulse{0%,100%{fill:var(--surface2)}25%{fill:var(--primary)}50%{fill:var(--surface2)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <line className="p3575-e" x1="170" y1="25" x2="95" y2="75" />
        <line className="p3575-e" x1="170" y1="25" x2="245" y2="75" />
        <line className="p3575-e" x1="95" y1="75" x2="55" y2="125" />
        <line className="p3575-e" x1="95" y1="75" x2="135" y2="125" />
        <line className="p3575-e" x1="245" y1="75" x2="205" y2="125" />
        <line className="p3575-e" x1="245" y1="75" x2="285" y2="125" />
        <g key="0"><circle className="p3575-n" cx="170" cy="25" r="16" style={{ animationDelay: '0.0s' }} /><text className="p3575-t" x="170" y="25">{"5"}</text></g>
        <g key="1"><circle className="p3575-n" cx="95" cy="75" r="16" style={{ animationDelay: '0.5s' }} /><text className="p3575-t" x="95" y="75">{"3"}</text></g>
        <g key="2"><circle className="p3575-n" cx="245" cy="75" r="16" style={{ animationDelay: '1.0s' }} /><text className="p3575-t" x="245" y="75">{"8"}</text></g>
        <g key="3"><circle className="p3575-n" cx="55" cy="125" r="16" style={{ animationDelay: '1.5s' }} /><text className="p3575-t" x="55" y="125">{"2"}</text></g>
        <g key="4"><circle className="p3575-n" cx="135" cy="125" r="16" style={{ animationDelay: '2.0s' }} /><text className="p3575-t" x="135" y="125">{"5"}</text></g>
        <g key="5"><circle className="p3575-n" cx="205" cy="125" r="16" style={{ animationDelay: '2.5s' }} /><text className="p3575-t" x="205" y="125">{"3"}</text></g>
        <g key="6"><circle className="p3575-n" cx="285" cy="125" r="16" style={{ animationDelay: '3.0s' }} /><text className="p3575-t" x="285" y="125">{"8"}</text></g>
      </svg>
      <figcaption>
        <p className="p3575-in">{"Rooted tree with values"}</p>
        <p className="p3575-act">{"Pick connected distinct digits"}</p>
        <span className="p3575-goal">{"Best total value"}</span>
      </figcaption>
    </figure>
  )
}
