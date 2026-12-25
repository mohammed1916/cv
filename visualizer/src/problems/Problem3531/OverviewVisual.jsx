export default function OverviewVisual() {
  return (
    <figure className="p3531-wrap" aria-label="Grid of buildings. Check all four neighbours.">
      <style>{".p3531-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3531-wrap p{margin:4px 0;font-size:.9rem}\n.p3531-in{color:var(--text-dim)}\n.p3531-act{font-weight:600}\n.p3531-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3531-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3531-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3531-wrap *{animation:none!important}}\n.p3531-dot{fill:var(--primary);animation:p3531-walk 5s linear infinite}\n@keyframes p3531-walk{0%{transform:translate(0,0)}25%{transform:translate(40px,0)}50%{transform:translate(80px,0)}75%{transform:translate(80px,40px)}100%{transform:translate(80px,80px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <g key="0"><rect className="p3531-c" x="110" y="8" width="40" height="40" /><text className="p3531-t" x="130" y="28">{"B"}</text></g>
        <g key="1"><rect className="p3531-c" x="150" y="8" width="40" height="40" /><text className="p3531-t" x="170" y="28">{"B"}</text></g>
        <g key="2"><rect className="p3531-c" x="190" y="8" width="40" height="40" /><text className="p3531-t" x="210" y="28">{"."}</text></g>
        <g key="3"><rect className="p3531-c" x="110" y="48" width="40" height="40" /><text className="p3531-t" x="130" y="68">{"B"}</text></g>
        <g key="4"><rect className="p3531-c" x="150" y="48" width="40" height="40" /><text className="p3531-t" x="170" y="68">{"B"}</text></g>
        <g key="5"><rect className="p3531-c" x="190" y="48" width="40" height="40" /><text className="p3531-t" x="210" y="68">{"B"}</text></g>
        <g key="6"><rect className="p3531-c" x="110" y="88" width="40" height="40" /><text className="p3531-t" x="130" y="108">{"."}</text></g>
        <g key="7"><rect className="p3531-c" x="150" y="88" width="40" height="40" /><text className="p3531-t" x="170" y="108">{"B"}</text></g>
        <g key="8"><rect className="p3531-c" x="190" y="88" width="40" height="40" /><text className="p3531-t" x="210" y="108">{"B"}</text></g>
        <circle className="p3531-dot" cx="130" cy="28" r="7" />
      </svg>
      <figcaption>
        <p className="p3531-in">{"Grid of buildings"}</p>
        <p className="p3531-act">{"Check all four neighbours"}</p>
        <span className="p3531-goal">{"Covered building count"}</span>
      </figcaption>
    </figure>
  )
}
