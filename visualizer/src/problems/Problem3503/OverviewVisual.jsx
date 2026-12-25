export default function OverviewVisual() {
  return (
    <figure className="p3503-wrap" aria-label="Substrings from two strings. Join pieces and check palindrome.">
      <style>{".p3503-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3503-wrap p{margin:4px 0;font-size:.9rem}\n.p3503-in{color:var(--text-dim)}\n.p3503-act{font-weight:600}\n.p3503-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3503-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3503-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3503-wrap *{animation:none!important}}\n.p3503-p{fill:var(--surface2);stroke:var(--primary);animation:p3503-bob 3.6s ease-in-out infinite}\n@keyframes p3503-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <g key="0"><rect className="p3503-p" x="22" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.0s' }} /><text className="p3503-t" x="55" y="72">{"ab"}</text></g>
        <g key="1"><rect className="p3503-p" x="99" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.4s' }} /><text className="p3503-t" x="132" y="72">{"ba"}</text></g>
        <g key="2"><rect className="p3503-p" x="176" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.8s' }} /><text className="p3503-t" x="209" y="72">{"cd"}</text></g>
        <g key="3"><rect className="p3503-p" x="253" y="50" width="66" height="44" rx="8" style={{ animationDelay: '1.2s' }} /><text className="p3503-t" x="286" y="72">{"ab"}</text></g>
      </svg>
      <figcaption>
        <p className="p3503-in">{"Substrings from two strings"}</p>
        <p className="p3503-act">{"Join pieces and check palindrome"}</p>
        <span className="p3503-goal">{"Longest palindrome length"}</span>
      </figcaption>
    </figure>
  )
}
