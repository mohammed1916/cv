// Unique scene for Problem 215: the incoming stream, the min-heap drawn as a tree,
// and the root candidate. Reads only the frame it receives.
export default function KthLargestElementScene({ run, step }) {
  const levels = []
  for (let start = 1, depth = 0; start - 1 < step.heap.length; start *= 2, depth++) {
    const indices = []
    for (let index = start - 1; index < Math.min(start * 2 - 1, step.heap.length); index++) indices.push(index)
    levels.push(indices)
  }
  return <div className="kl215-scene">
    <section aria-label="Number stream">
      <h4>Stream of numbers (k = {step.k})</h4>
      <div className="kl215-stream">
        {run.input.nums.map((value, index) => <span key={index}
          className={`kl215-num${step.i === index ? ' kl215-num--current' : ''}${index < step.i ? ' kl215-num--seen' : ''}`}>{value}</span>)}
      </div>
    </section>
    <section aria-label="Min-heap">
      <h4>Min-heap of at most k values</h4>
      <div className="kl215-tree">
        {levels.map((indices, depth) => <div key={depth} className="kl215-level">
          {indices.map(index => <div key={index}
            className={`kl215-node${index === 0 ? ' kl215-node--root' : ''}${index === step.cursor ? ' kl215-node--cursor' : ''}`}>
            {step.heap[index]}<small>{index}</small>
          </div>)}
        </div>)}
        {step.heap.length === 0 && <span className="kl215-empty">empty</span>}
      </div>
    </section>
    <section aria-label="Answer candidate">
      <div className="kl215-stats">
        <span>Root (kth largest candidate): <b>{step.heap.length ? step.heap[0] : '—'}</b></span>
        <span>Size: <b>{step.heap.length}</b> / k = {step.k}</span>
        {step.removed !== null && <span>Removed: <b>{step.removed}</b></span>}
      </div>
    </section>
    <style>{`
      .kl215-scene{display:flex;flex-direction:column;gap:12px}
      .kl215-scene h4{margin:0 0 6px;font-size:12px}
      .kl215-stream{display:flex;flex-wrap:wrap;gap:4px}
      .kl215-num{padding:4px 8px;border:1px solid var(--border);border-radius:4px;font-size:13px}
      .kl215-num--seen{opacity:.55}
      .kl215-num--current{background:#fde68a;font-weight:700;color:#0f172a;}
      .kl215-tree{display:flex;flex-direction:column;align-items:center;gap:8px;min-height:60px}
      .kl215-level{display:flex;gap:10px;justify-content:center}
      .kl215-node{min-width:38px;padding:5px 7px;border:1px solid #0ea5e9;border-radius:999px;text-align:center;font-weight:700;font-size:13px;background:var(--surface)}
      .kl215-node small{display:block;font-weight:400;font-size:10px;color:var(--text-muted)}
      .kl215-node--root{background:#dbeafe;color:#0f172a;}
      .kl215-node--cursor{outline:2px solid #f59e0b}
      .kl215-empty{color:var(--text-muted);font-size:12px}
      .kl215-stats{display:flex;flex-wrap:wrap;gap:14px;font-size:13px}
    `}</style>
  </div>
}
