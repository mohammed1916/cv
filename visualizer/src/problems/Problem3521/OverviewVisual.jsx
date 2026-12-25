export default function OverviewVisual() {
  return (
    <figure className="p3521-wrap" aria-label="Purchase records. Count item pairs bought together.">
      <style>{".p3521-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3521-wrap p{margin:4px 0;font-size:.9rem}\n.p3521-in{color:var(--text-dim)}\n.p3521-act{font-weight:600}\n.p3521-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3521-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3521-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3521-wrap *{animation:none!important}}\n.p3521-row{fill:none;stroke:var(--primary);stroke-width:2.5;animation:p3521-down 4.5s steps(3,end) infinite}\n.p3521-h{fill:var(--text-dim);font-size:12px;font-weight:700;text-anchor:middle}\n@keyframes p3521-down{from{transform:translateY(0)}to{transform:translateY(60px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <text className="p3521-h" x="60" y="20">{"order"}</text>
        <text className="p3521-h" x="170" y="20">{"item"}</text>
        <text className="p3521-h" x="280" y="20">{"buyer"}</text>
        <g key="0-0"><rect className="p3521-c" x="10" y="32" width="100" height="26" rx="4" /><text className="p3521-t" x="60" y="45">{"order"}</text></g>
        <g key="0-1"><rect className="p3521-c" x="120" y="32" width="100" height="26" rx="4" /><text className="p3521-t" x="170" y="45">{"item"}</text></g>
        <g key="0-2"><rect className="p3521-c" x="230" y="32" width="100" height="26" rx="4" /><text className="p3521-t" x="280" y="45">{"buyer"}</text></g>
        <g key="1-0"><rect className="p3521-c" x="10" y="62" width="100" height="26" rx="4" /><text className="p3521-t" x="60" y="75">{"order"}</text></g>
        <g key="1-1"><rect className="p3521-c" x="120" y="62" width="100" height="26" rx="4" /><text className="p3521-t" x="170" y="75">{"item"}</text></g>
        <g key="1-2"><rect className="p3521-c" x="230" y="62" width="100" height="26" rx="4" /><text className="p3521-t" x="280" y="75">{"buyer"}</text></g>
        <g key="2-0"><rect className="p3521-c" x="10" y="92" width="100" height="26" rx="4" /><text className="p3521-t" x="60" y="105">{"order"}</text></g>
        <g key="2-1"><rect className="p3521-c" x="120" y="92" width="100" height="26" rx="4" /><text className="p3521-t" x="170" y="105">{"item"}</text></g>
        <g key="2-2"><rect className="p3521-c" x="230" y="92" width="100" height="26" rx="4" /><text className="p3521-t" x="280" y="105">{"buyer"}</text></g>
        <rect className="p3521-row" x="6" y="28" width="328" height="34" rx="6" />
      </svg>
      <figcaption>
        <p className="p3521-in">{"Purchase records"}</p>
        <p className="p3521-act">{"Count item pairs bought together"}</p>
        <span className="p3521-goal">{"Frequent pairs list"}</span>
      </figcaption>
    </figure>
  )
}
