// Overview visual for Problem 458: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Pigs act as digits; find the poisoned bucket in base rounds plus one";
const ITEMS = ["b1", "b2", "b3", "b4", "b5"];
const CSS = "\n.ov458-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov458-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov458-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov458-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov458-wrap *{animation:none!important}}\n\n.ov458-bin{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:64px;padding:6px;border:1px dashed var(--border);border-radius:10px;min-height:90px}\n.ov458-binlabel{font-size:.78rem;color:var(--text-dim);font-family:monospace}\n.ov458-drop{padding:2px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 25%,var(--surface2));font-size:.8rem;animation:ov458-drop 3.6s ease-in infinite;animation-delay:var(--d)}\n@keyframes ov458-drop{0%{transform:translateY(-26px);opacity:0}25%{opacity:1}55%,100%{transform:translateY(0);opacity:1}}";

export default function OverviewVisual() {

  const bins = [...new Set(ITEMS)].slice(0, 5);
  return (
    <>
      <style>{CSS}</style>
      <div className="ov458-wrap"><p className="ov458-task">{TASK}</p>
    <div className="ov458-stage" style={{ alignItems: 'stretch', gap: 10 }}>
      {bins.map((b, bi) => (<div key={bi} className="ov458-bin"><div className="ov458-binlabel">{b}</div>
        {ITEMS.map((v, i) => (v === b ? <span key={i} className="ov458-drop" style={{ '--d': `${i * 0.35}s` }}>{v}</span> : null))}
      </div>))}
    </div></div>
    </>
  );
}
