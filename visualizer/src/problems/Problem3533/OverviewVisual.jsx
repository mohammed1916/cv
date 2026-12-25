export default function OverviewVisual() {
  return (
    <figure className="p3533-wrap" aria-label="Numbers to reorder. Try orders for divisibility.">
      <style>{".p3533-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3533-wrap p{margin:4px 0;font-size:.9rem}\n.p3533-in{color:var(--text-dim)}\n.p3533-act{font-weight:600}\n.p3533-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3533-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3533-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3533-wrap *{animation:none!important}}\n.p3533-hl{fill:none;stroke:var(--primary);stroke-width:3;animation:p3533-slide 4s steps(4,end) infinite}\n.p3533-fill{fill:var(--primary);opacity:.35;transform-box:fill-box;transform-origin:left;animation:p3533-grow 4s ease-in-out infinite}\n@keyframes p3533-slide{from{transform:translateX(0)}to{transform:translateX(240px)}}\n@keyframes p3533-grow{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <rect className="p3533-fill" x="20" y="100" width="300" height="24" rx="12" />
        <g key="0"><rect className="p3533-c" x="20" y="40" width="50" height="40" rx="6" /><text className="p3533-t" x="45" y="60">{"3"}</text></g>
        <g key="1"><rect className="p3533-c" x="80" y="40" width="50" height="40" rx="6" /><text className="p3533-t" x="105" y="60">{"30"}</text></g>
        <g key="2"><rect className="p3533-c" x="140" y="40" width="50" height="40" rx="6" /><text className="p3533-t" x="165" y="60">{"34"}</text></g>
        <g key="3"><rect className="p3533-c" x="200" y="40" width="50" height="40" rx="6" /><text className="p3533-t" x="225" y="60">{"3"}</text></g>
        <g key="4"><rect className="p3533-c" x="260" y="40" width="50" height="40" rx="6" /><text className="p3533-t" x="285" y="60">{"30"}</text></g>
        <rect className="p3533-hl" x="15" y="34" width="60" height="52" rx="8" />
      </svg>
      <figcaption>
        <p className="p3533-in">{"Numbers to reorder"}</p>
        <p className="p3533-act">{"Try orders for divisibility"}</p>
        <span className="p3533-goal">{"Smallest valid order"}</span>
      </figcaption>
    </figure>
  )
}
