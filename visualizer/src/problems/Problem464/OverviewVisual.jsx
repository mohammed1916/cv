// Overview visual for Problem 464: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Players pick numbers; memoise each state as a bitmask";
const ITEMS = ["1", "2", "3", "4", "5"];
const CSS = "\n.ov464-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov464-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov464-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov464-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov464-wrap *{animation:none!important}}\n\n.ov464-bit{width:26px;height:26px;display:inline-flex;align-items:center;justify-content:center;border-radius:6px;font-family:monospace;background:var(--surface2);border:1px solid var(--border);animation:ov464-bit 3.4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov464-bit{0%,100%{background:var(--surface2)}25%,55%{background:color-mix(in srgb,var(--primary) 35%,var(--surface2));color:var(--text)}}";

export default function OverviewVisual() {

  return (
    <>
      <style>{CSS}</style>
      <div className="ov464-wrap"><p className="ov464-task">{TASK}</p>
    <div className="ov464-stage" style={{ flexDirection: 'column', alignItems: 'center', gap: 6 }}>
      {ITEMS.map((s, r) => (<div key={r} className="ov464-row" style={{ gap: 4 }}>{[...s].map((ch, c) => (
        <span key={c} className="ov464-bit" style={{ '--d': `${(r * 3 + c) * 0.25}s` }}>{ch}</span>))}</div>))}
    </div></div>
    </>
  );
}
