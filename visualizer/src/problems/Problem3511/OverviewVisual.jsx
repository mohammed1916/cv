export default function OverviewVisual() {
  return (
    <figure className="p3511-wrap" aria-label="Array with negatives. Replace window with positive values.">
      <style>{".p3511-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3511-wrap p{margin:4px 0;font-size:.9rem}\n.p3511-in{color:var(--text-dim)}\n.p3511-act{font-weight:600}\n.p3511-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3511-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3511-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3511-wrap *{animation:none!important}}\n.p3511-hl{fill:none;stroke:var(--primary);stroke-width:3;animation:p3511-slide 4s steps(4,end) infinite}\n.p3511-fill{fill:var(--primary);opacity:.35;transform-box:fill-box;transform-origin:left;animation:p3511-grow 4s ease-in-out infinite}\n@keyframes p3511-slide{from{transform:translateX(0)}to{transform:translateX(240px)}}\n@keyframes p3511-grow{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <rect className="p3511-fill" x="20" y="100" width="300" height="24" rx="12" />
        <g key="0"><rect className="p3511-c" x="20" y="40" width="50" height="40" rx="6" /><text className="p3511-t" x="45" y="60">{"-2"}</text></g>
        <g key="1"><rect className="p3511-c" x="80" y="40" width="50" height="40" rx="6" /><text className="p3511-t" x="105" y="60">{"4"}</text></g>
        <g key="2"><rect className="p3511-c" x="140" y="40" width="50" height="40" rx="6" /><text className="p3511-t" x="165" y="60">{"-1"}</text></g>
        <g key="3"><rect className="p3511-c" x="200" y="40" width="50" height="40" rx="6" /><text className="p3511-t" x="225" y="60">{"3"}</text></g>
        <g key="4"><rect className="p3511-c" x="260" y="40" width="50" height="40" rx="6" /><text className="p3511-t" x="285" y="60">{"-2"}</text></g>
        <rect className="p3511-hl" x="15" y="34" width="60" height="52" rx="8" />
      </svg>
      <figcaption>
        <p className="p3511-in">{"Array with negatives"}</p>
        <p className="p3511-act">{"Replace window with positive values"}</p>
        <span className="p3511-goal">{"Cheapest fix"}</span>
      </figcaption>
    </figure>
  )
}
