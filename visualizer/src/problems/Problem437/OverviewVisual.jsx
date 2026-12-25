// Overview visual for Problem 437: a looping picture of the task.
// Wording and sample data are specific to this problem; the motion is CSS keyframes.
const TASK = "Count downward paths whose values sum to the target";
const ITEMS = ["10", "5", "-3", "3", "2", "11"];
const CSS = "\n.ov437-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;padding:14px 12px;color:var(--text)}\n.ov437-task{margin:0;font-size:.95rem;color:var(--text-dim);text-align:center;max-width:520px}\n.ov437-stage{display:flex;align-items:flex-end;justify-content:center;flex-wrap:wrap;gap:6px;min-height:120px;width:100%;max-width:520px}\n.ov437-row{display:flex;justify-content:center;align-items:center}\n@media (prefers-reduced-motion: reduce){.ov437-wrap *{animation:none!important}}\n\n.ov437-node{width:34px;height:34px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--border);background:var(--surface2);margin:4px 6px;font-size:.8rem;animation:ov437-pop 4s ease-in-out infinite;animation-delay:var(--d)}\n@keyframes ov437-pop{0%,100%{border-color:var(--border);transform:scale(1)}10%,30%{border-color:var(--primary);transform:scale(1.12)}50%{transform:scale(1)}}";

export default function OverviewVisual() {

  const rows = []; let at = 0; let size = 1;
  while (at < ITEMS.length) { rows.push(ITEMS.slice(at, at + size)); at += size; size *= 2; }
  return (
    <>
      <style>{CSS}</style>
      <div className="ov437-wrap"><p className="ov437-task">{TASK}</p>
    <div className="ov437-stage" style={{ flexDirection: 'column', alignItems: 'center' }}>
      {rows.map((row, r) => (<div key={r} className="ov437-row">{row.map((v, c) => (
        <span key={c} className="ov437-node" style={{ '--d': `${(2 ** r - 1 + c) * 0.35}s` }}>{v}</span>))}</div>))}
    </div></div>
    </>
  );
}
