export default function OverviewVisual() {
  return (
    <figure className="p3673-wrap" aria-label="Session rows. List idle open sessions.">
      <style>{".p3673-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3673-wrap p{margin:4px 0;font-size:.9rem}\n.p3673-in{color:var(--text-dim)}\n.p3673-act{font-weight:600}\n.p3673-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3673-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3673-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3673-wrap *{animation:none!important}}\n.p3673-row{fill:none;stroke:var(--primary);stroke-width:2.5;animation:p3673-down 4.5s steps(3,end) infinite}\n.p3673-h{fill:var(--text-dim);font-size:12px;font-weight:700;text-anchor:middle}\n@keyframes p3673-down{from{transform:translateY(0)}to{transform:translateY(60px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <text className="p3673-h" x="60" y="20">{"session"}</text>
        <text className="p3673-h" x="170" y="20">{"last"}</text>
        <text className="p3673-h" x="280" y="20">{"status"}</text>
        <g key="0-0"><rect className="p3673-c" x="10" y="32" width="100" height="26" rx="4" /><text className="p3673-t" x="60" y="45">{"session"}</text></g>
        <g key="0-1"><rect className="p3673-c" x="120" y="32" width="100" height="26" rx="4" /><text className="p3673-t" x="170" y="45">{"last"}</text></g>
        <g key="0-2"><rect className="p3673-c" x="230" y="32" width="100" height="26" rx="4" /><text className="p3673-t" x="280" y="45">{"status"}</text></g>
        <g key="1-0"><rect className="p3673-c" x="10" y="62" width="100" height="26" rx="4" /><text className="p3673-t" x="60" y="75">{"session"}</text></g>
        <g key="1-1"><rect className="p3673-c" x="120" y="62" width="100" height="26" rx="4" /><text className="p3673-t" x="170" y="75">{"last"}</text></g>
        <g key="1-2"><rect className="p3673-c" x="230" y="62" width="100" height="26" rx="4" /><text className="p3673-t" x="280" y="75">{"status"}</text></g>
        <g key="2-0"><rect className="p3673-c" x="10" y="92" width="100" height="26" rx="4" /><text className="p3673-t" x="60" y="105">{"session"}</text></g>
        <g key="2-1"><rect className="p3673-c" x="120" y="92" width="100" height="26" rx="4" /><text className="p3673-t" x="170" y="105">{"last"}</text></g>
        <g key="2-2"><rect className="p3673-c" x="230" y="92" width="100" height="26" rx="4" /><text className="p3673-t" x="280" y="105">{"status"}</text></g>
        <rect className="p3673-row" x="6" y="28" width="328" height="34" rx="6" />
      </svg>
      <figcaption>
        <p className="p3673-in">{"Session rows"}</p>
        <p className="p3673-act">{"List idle open sessions"}</p>
        <span className="p3673-goal">{"Zombie list"}</span>
      </figcaption>
    </figure>
  )
}
