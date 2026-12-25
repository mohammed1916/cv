export default function OverviewVisual() {
  return (
    <figure className="p3579-wrap" aria-label="Two strings to convert. Fix pieces with swap or reverse.">
      <style>{".p3579-wrap{margin:0 auto;max-width:420px;font-family:inherit;color:var(--text)}\n.p3579-wrap p{margin:4px 0;font-size:.9rem}\n.p3579-in{color:var(--text-dim)}\n.p3579-act{font-weight:600}\n.p3579-goal{display:inline-block;margin-top:6px;padding:3px 10px;border:1px solid var(--primary);border-radius:999px;color:var(--primary);font-size:.85rem}\n.p3579-t{fill:var(--text);font-size:13px;font-weight:600;text-anchor:middle;dominant-baseline:middle}\n.p3579-c{fill:var(--surface2);stroke:var(--border)}\n@media (prefers-reduced-motion: reduce){.p3579-wrap *{animation:none!important}}\n.p3579-p{fill:var(--surface2);stroke:var(--primary);animation:p3579-bob 3.6s ease-in-out infinite}\n@keyframes p3579-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-14px)}}"}</style>
      <svg viewBox="0 0 340 150" width="100%" role="img" aria-hidden="true">
        <g key="0"><rect className="p3579-p" x="22" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.0s' }} /><text className="p3579-t" x="55" y="72">{"ab"}</text></g>
        <g key="1"><rect className="p3579-p" x="99" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.4s' }} /><text className="p3579-t" x="132" y="72">{"cd"}</text></g>
        <g key="2"><rect className="p3579-p" x="176" y="50" width="66" height="44" rx="8" style={{ animationDelay: '0.8s' }} /><text className="p3579-t" x="209" y="72">{"ef"}</text></g>
        <g key="3"><rect className="p3579-p" x="253" y="50" width="66" height="44" rx="8" style={{ animationDelay: '1.2s' }} /><text className="p3579-t" x="286" y="72">{"ab"}</text></g>
      </svg>
      <figcaption>
        <p className="p3579-in">{"Two strings to convert"}</p>
        <p className="p3579-act">{"Fix pieces with swap or reverse"}</p>
        <span className="p3579-goal">{"Fewest operation cost"}</span>
      </figcaption>
    </figure>
  )
}
