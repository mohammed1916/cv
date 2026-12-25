// Overview visual for Problem 432: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Keep counts and read the max and min key in constant time";
const ITEMS = ["a", "b", "a", "c", "a"];
const CSS = "\n.ov432-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov432-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov432-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov432-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov432-wrap *{animation:none!important}}\n\n.ov432-bin{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:64px;padding:6px;border:1px dashed var(--border);border-radius:10px;min-height:90px}\n.ov432-binlabel{font-size:.78rem;color:var(--text-dim);font-family:monospace}\n.ov432-drop{padding:2px 8px;border-radius:6px;background:color-mix(in srgb,var(--primary) 25%,var(--surface2));font-size:.8rem;animation:ov432-drop 3.6s ease-in infinite;animation-delay:var(--d)}\n@keyframes ov432-drop{0%{transform:translateY(-26px);opacity:0}25%{opacity:1}55%,100%{transform:translateY(0);opacity:1}}";

export default function OverviewVisual() {

  const bins = [...new Set(ITEMS)].slice(0, 5);
  return (
    <>
      <style>{CSS}</style>
      <div className="ov432-wrap"><p className="ov432-task">{TASK}</p>
    <div className="ov432-stage" style={{ alignItems: 'stretch', gap: 10 }}>
      {bins.map((b, bi) => (<div key={bi} className="ov432-bin"><div className="ov432-binlabel">{b}</div>
        {ITEMS.map((v, i) => (v === b ? <span key={i} className="ov432-drop" style={{ '--d': `${i * 0.35}s` }}>{v}</span> : null))}
      </div>))}
    </div></div>
    </>
  );
}
