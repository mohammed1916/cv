// Overview visual for Problem 626: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Swap each adjacent seat pair";
const ITEMS = ["1:Ann", "2:Bob", "3:Cy"];
const CSS = "\n.ov626-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov626-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov626-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov626-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov626-wrap *{animation:none!important}}\n\n.ov626-line{display:flex;justify-content:space-between;gap:10px;padding:6px 10px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);font-size:.85rem;animation:ov626-line 4.8s ease-in-out infinite;animation-delay:var(--d)}\n.ov626-line b{font-weight:600;color:var(--text-dim)}\n.ov626-hit b{color:var(--primary)}\n@keyframes ov626-line{0%,100%{opacity:.45}25%,60%{opacity:1}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov626-wrap"><p className="ov626-task">{TASK}</p>
    <div className="ov626-stage" style={{ flexDirection: 'column', alignItems: 'stretch', minHeight: 0 }}>
      {ITEMS.map((raw, i) => { const hit = raw.startsWith('+'); const txt = hit ? raw.slice(1) : raw;
        return (<div key={i} className={hit ? 'ov626-line ov626-hit' : 'ov626-line'} style={{ '--d': `${i * 0.6}s` }}>
          <span>{txt.replace(/:/g, ' | ')}</span><b>{hit ? 'keep' : 'skip'}</b></div>); })}
    </div></div>
    </>
  );
}
