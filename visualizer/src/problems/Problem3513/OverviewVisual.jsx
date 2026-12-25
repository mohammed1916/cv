export default function OverviewVisual() {
  return (
    <figure className="p3513-wrap" aria-label="Permutation values. XOR combinations of triplets.">
      <style>{".p3513-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3513-wrap p{margin:4px 0;font-size:.9rem}\n.p3513-in{color:var(--text-dim)}\n.p3513-act{font-weight:600}\n.p3513-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3513-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3513-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3513-wrap *{animation:none!important}}\n.p3513-hl{fill:none;stroke:var(--primary);stroke-width:3;animation:p3513-slide 4s steps(4,end) infinite}\n.p3513-fill{fill:var(--primary);opacity:.35;transform-box:fill-box;transform-origin:left;animation:p3513-grow 4s ease-in-out infinite}\n@keyframes p3513-slide{from{transform:translateX(0)}to{transform:translateX(240px)}}\n@keyframes p3513-grow{0%{transform:scaleX(0)}100%{transform:scaleX(1)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <rect className="p3513-fill" x="20" y="100" width="300" height="24" rx="12" />
        <g key="0"><rect className="p3513-c" x="20" y="40" width="50" height="40" rx="6" /><text className="p3513-t" x="45" y="60">{"1"}</text></g>
        <g key="1"><rect className="p3513-c" x="80" y="40" width="50" height="40" rx="6" /><text className="p3513-t" x="105" y="60">{"2"}</text></g>
        <g key="2"><rect className="p3513-c" x="140" y="40" width="50" height="40" rx="6" /><text className="p3513-t" x="165" y="60">{"3"}</text></g>
        <g key="3"><rect className="p3513-c" x="200" y="40" width="50" height="40" rx="6" /><text className="p3513-t" x="225" y="60">{"4"}</text></g>
        <g key="4"><rect className="p3513-c" x="260" y="40" width="50" height="40" rx="6" /><text className="p3513-t" x="285" y="60">{"1"}</text></g>
        <rect className="p3513-hl" x="15" y="34" width="60" height="52" rx="8" />
      </svg>
      <figcaption>
        <p className="p3513-in">{"Permutation values"}</p>
        <p className="p3513-act">{"XOR combinations of triplets"}</p>
        <span className="p3513-goal">{"Distinct XOR values"}</span>
      </figcaption>
    </figure>
  )
}
