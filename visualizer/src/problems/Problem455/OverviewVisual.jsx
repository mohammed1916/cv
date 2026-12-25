// Overview visual for Problem 455: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Give each child the smallest cookie that satisfies them";
const ITEMS = ["1", "2", "3", "1", "1", "2"];
const CSS = "\n.ov455-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov455-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov455-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov455-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov455-wrap *{animation:none!important}}\n\n.ov455-chip{padding:4px 9px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem}\n.ov455-op{color:var(--text-dim)}\n.ov455-res{padding:4px 9px;border-radius:8px;font-weight:600;color:var(--primary);animation:ov455-res 3.2s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov455-res{0%,100%{opacity:.2}30%,70%{opacity:1}}";

export default function OverviewVisual() {

  const groups = []; for (let i = 0; i < ITEMS.length; i += 2) groups.push(ITEMS.slice(i, i + 2));
  return (
    <>
      <style>{CSS}</style>
      <div className="ov455-wrap"><p className="ov455-task">{TASK}</p>
    <div className="ov455-stage" style={{ flexDirection: 'column', alignItems: 'center' }}>
      {groups.map((g, gi) => (<div key={gi} className="ov455-row" style={{ gap: 8, '--d': `${gi * 0.8}s` }}>
        <span className="ov455-chip">{g[0]}</span><span className="ov455-op">+</span>
        <span className="ov455-chip">{g[1] ?? '0'}</span><span className="ov455-op">&rarr;</span>
        <span className="ov455-res" style={{ '--d': `${gi * 0.8}s` }}>{Number.isFinite(Number(g[0])) && Number.isFinite(Number(g[1])) ? Number(g[0]) + Number(g[1]) : '?'}</span>
      </div>))}
    </div></div>
    </>
  );
}
