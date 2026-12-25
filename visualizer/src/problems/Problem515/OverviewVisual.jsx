// Overview visual for Problem 515: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Largest value in each row";
const ITEMS = ["1", "3", "2", "5", "3", "9"];
const CSS = "\n.ov515-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov515-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov515-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov515-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov515-wrap *{animation:none!important}}\n\n.ov515-node{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--border);background:var(--surface2);margin:4px 6px;font-size:.8rem;animation:ov515-pop 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov515-pop{0%,100%{border-color:var(--border);transform:scale(1)}10%,30%{border-color:var(--primary);transform:scale(1.12)}50%{transform:scale(1)}}";

export default function OverviewVisual() {

  const rows = []; let at = 0; let size = 1;
  while (at < ITEMS.length) { rows.push(ITEMS.slice(at, at + size)); at += size; size *= 2; }
  return (
    <>
      <style>{CSS}</style>
      <div className="ov515-wrap"><p className="ov515-task">{TASK}</p>
    <div className="ov515-stage" style={{ flexDirection: 'column', alignItems: 'center' }}>
      {rows.map((row, r) => (<div key={r} className="ov515-row">{row.map((v, c) => (
        <span key={c} className="ov515-node" style={{ '--d': `${(2 ** r - 1 + c) * 0.35}s` }}>{v}</span>))}</div>))}
    </div></div>
    </>
  );
}
