export default function OverviewVisual() {
  return (
    <figure className="p3642-wrap" aria-label="Book and review tables. Find polarised reviews.">
      <style>{".p3642-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3642-wrap p{margin:4px 0;font-size:.9rem}\n.p3642-in{color:var(--text-dim)}\n.p3642-act{font-weight:600}\n.p3642-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3642-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3642-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3642-wrap *{animation:none!important}}\n.p3642-row{fill:none;stroke:var(--primary);stroke-width:2.5;animation:p3642-down 4.5s steps(3,end) infinite}\n.p3642-h{fill:var(--text-dim);font-size:12px;font-weight:700;text-anchor:middle}\n@keyframes p3642-down{from{transform:translateY(0)}to{transform:translateY(60px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <text className="p3642-h" x="60" y="20">{"book"}</text>
        <text className="p3642-h" x="170" y="20">{"review"}</text>
        <text className="p3642-h" x="280" y="20">{"polar"}</text>
        <g key="0-0"><rect className="p3642-c" x="10" y="32" width="100" height="26" rx="4" /><text className="p3642-t" x="60" y="45">{"book"}</text></g>
        <g key="0-1"><rect className="p3642-c" x="120" y="32" width="100" height="26" rx="4" /><text className="p3642-t" x="170" y="45">{"review"}</text></g>
        <g key="0-2"><rect className="p3642-c" x="230" y="32" width="100" height="26" rx="4" /><text className="p3642-t" x="280" y="45">{"polar"}</text></g>
        <g key="1-0"><rect className="p3642-c" x="10" y="62" width="100" height="26" rx="4" /><text className="p3642-t" x="60" y="75">{"book"}</text></g>
        <g key="1-1"><rect className="p3642-c" x="120" y="62" width="100" height="26" rx="4" /><text className="p3642-t" x="170" y="75">{"review"}</text></g>
        <g key="1-2"><rect className="p3642-c" x="230" y="62" width="100" height="26" rx="4" /><text className="p3642-t" x="280" y="75">{"polar"}</text></g>
        <g key="2-0"><rect className="p3642-c" x="10" y="92" width="100" height="26" rx="4" /><text className="p3642-t" x="60" y="105">{"book"}</text></g>
        <g key="2-1"><rect className="p3642-c" x="120" y="92" width="100" height="26" rx="4" /><text className="p3642-t" x="170" y="105">{"review"}</text></g>
        <g key="2-2"><rect className="p3642-c" x="230" y="92" width="100" height="26" rx="4" /><text className="p3642-t" x="280" y="105">{"polar"}</text></g>
        <rect className="p3642-row" x="6" y="28" width="328" height="34" rx="6" />
      </svg>
      <figcaption>
        <p className="p3642-in">{"Book and review tables"}</p>
        <p className="p3642-act">{"Find polarised reviews"}</p>
        <span className="p3642-goal">{"Book list"}</span>
      </figcaption>
    </figure>
  )
}
