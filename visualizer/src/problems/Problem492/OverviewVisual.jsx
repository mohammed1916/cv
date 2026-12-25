// Overview visual for Problem 492: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Pick the width nearest the square root of the area";
const ITEMS = ["12", "4", "3"];
const CSS = "\n.ov492-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov492-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov492-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov492-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov492-wrap *{animation:none!important}}\n\n.ov492-chip{padding:4px 9px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem}\n.ov492-op{color:var(--text-dim)}\n.ov492-res{padding:4px 9px;border-radius:8px;font-weight:600;color:var(--primary);animation:ov492-res 3.2s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov492-res{0%,100%{opacity:.2}30%,70%{opacity:1}}";

export default function OverviewVisual() {

  const groups = []; for (let i = 0; i < ITEMS.length; i += 2) groups.push(ITEMS.slice(i, i + 2));
  return (
    <>
      <style>{CSS}</style>
      <div className="ov492-wrap"><p className="ov492-task">{TASK}</p>
    <div className="ov492-stage" style={{ flexDirection: 'column', alignItems: 'center' }}>
      {groups.map((g, gi) => (<div key={gi} className="ov492-row" style={{ gap: 8, '--d': `${gi * 0.8}s` }}>
        <span className="ov492-chip">{g[0]}</span><span className="ov492-op">+</span>
        <span className="ov492-chip">{g[1] ?? '0'}</span><span className="ov492-op">&rarr;</span>
        <span className="ov492-res" style={{ '--d': `${gi * 0.8}s` }}>{Number.isFinite(Number(g[0])) && Number.isFinite(Number(g[1])) ? Number(g[0]) + Number(g[1]) : '?'}</span>
      </div>))}
    </div></div>
    </>
  );
}
