export default function OverviewVisual() {
  return (
    <figure className="p3609-wrap" aria-label="Start and target points. Add one coordinate each move.">
      <style>{".p3609-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3609-wrap p{margin:4px 0;font-size:.9rem}\n.p3609-in{color:var(--text-dim)}\n.p3609-act{font-weight:600}\n.p3609-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3609-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3609-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3609-wrap *{animation:none!important}}\n.p3609-dot{fill:var(--primary);animation:p3609-walk 5s linear infinite}\n@keyframes p3609-walk{0%{transform:translate(0,0)}25%{transform:translate(40px,0)}50%{transform:translate(80px,0)}75%{transform:translate(80px,40px)}100%{transform:translate(80px,80px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <g key="0"><rect className="p3609-c" x="110" y="8" width="40" height="40" /><text className="p3609-t" x="130" y="28">{"0"}</text></g>
        <g key="1"><rect className="p3609-c" x="150" y="8" width="40" height="40" /><text className="p3609-t" x="170" y="28">{"0"}</text></g>
        <g key="2"><rect className="p3609-c" x="190" y="8" width="40" height="40" /><text className="p3609-t" x="210" y="28">{"5"}</text></g>
        <g key="3"><rect className="p3609-c" x="110" y="48" width="40" height="40" /><text className="p3609-t" x="130" y="68">{"7"}</text></g>
        <g key="4"><rect className="p3609-c" x="150" y="48" width="40" height="40" /><text className="p3609-t" x="170" y="68">{"0"}</text></g>
        <g key="5"><rect className="p3609-c" x="190" y="48" width="40" height="40" /><text className="p3609-t" x="210" y="68">{"0"}</text></g>
        <g key="6"><rect className="p3609-c" x="110" y="88" width="40" height="40" /><text className="p3609-t" x="130" y="108">{"5"}</text></g>
        <g key="7"><rect className="p3609-c" x="150" y="88" width="40" height="40" /><text className="p3609-t" x="170" y="108">{"7"}</text></g>
        <g key="8"><rect className="p3609-c" x="190" y="88" width="40" height="40" /><text className="p3609-t" x="210" y="108">{"0"}</text></g>
        <circle className="p3609-dot" cx="130" cy="28" r="7" />
      </svg>
      <figcaption>
        <p className="p3609-in">{"Start and target points"}</p>
        <p className="p3609-act">{"Add one coordinate each move"}</p>
        <span className="p3609-goal">{"Fewest moves"}</span>
      </figcaption>
    </figure>
  )
}
