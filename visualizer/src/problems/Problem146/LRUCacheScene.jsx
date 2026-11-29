// Unique scene for Problem 146: the doubly linked list (left = least recent, right = most recent),
// the hash map of keys, and the outputs so far. It reads only the frame it is given.
export default function LRUCacheScene({ step }) {
  const lruFirst = [...step.order].reverse()
  const size = step.order.length
  const focus = step.key
  const evicted = step.evicted
  const command = step.command ? `${step.command}(${step.command === 'get' ? step.key : `${step.key}, ${step.value}`})` : 'constructor'
  return <div className="lru-scene">
    <div className="lru-scene__head">
      <span>Size {size} / capacity {step.capacity}</span>
      <span className="lru-scene__cmd">Operation: <b>{command}</b></span>
    </div>
    <section aria-label="Recency list">
      <h4>Recency list: LEFT = least recent (LRU), RIGHT = most recent (MRU)</h4>
      <div className="lru-scene__track">
        <div className="lru-scene__dummy">LEFT<small>LRU end</small></div>
        {lruFirst.length === 0 && <span className="lru-scene__empty">empty</span>}
        {lruFirst.map((entry, index) => {
          const isLru = index === 0
          const isFocus = entry.key === focus
          return <div key={entry.key} className={`lru-scene__node${isFocus ? ' lru-scene__node--focus' : ''}${isLru ? ' lru-scene__node--lru' : ''}`}>
            <small>key</small><strong>{entry.key}</strong><small>value</small><b>{entry.value}</b>
            {isLru && <em>next to evict</em>}
          </div>
        })}
        <div className="lru-scene__dummy">RIGHT<small>MRU end</small></div>
      </div>
      {evicted !== null && evicted !== undefined && <p className="lru-scene__evicted" role="status">Evicted key {evicted} from the back.</p>}
    </section>
    <section aria-label="Hash map">
      <h4>Hash map (key to node)</h4>
      {size === 0 ? <span className="lru-scene__empty">cache is empty</span>
        : <ul className="lru-scene__map">
          {step.order.map(entry => <li key={entry.key} className={entry.key === focus ? 'is-focus' : ''}>
            <span>{entry.key}</span><span aria-hidden="true">→</span><span>Node({entry.key}, {entry.value})</span>
          </li>)}
        </ul>}
    </section>
    <section aria-label="Outputs so far">
      <h4>Outputs so far</h4>
      <div className="lru-scene__outputs">
        {step.outputs.length === 0 ? <span className="lru-scene__empty">none yet</span>
          : step.outputs.map((value, index) => <span key={index} className="lru-scene__out">{value === null ? 'null' : value}</span>)}
      </div>
    </section>
    <style>{`
      .lru-scene{display:flex;flex-direction:column;gap:12px;font-size:12px}
      .lru-scene h4{margin:0 0 6px;font-size:12px}
      .lru-scene__head{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap}
      .lru-scene__track{display:flex;align-items:stretch;gap:6px;overflow-x:auto;padding:4px 0}
      .lru-scene__dummy{min-width:64px;padding:8px;border:1px dashed var(--border);border-radius:6px;text-align:center;font-weight:700;display:flex;flex-direction:column;justify-content:center}
      .lru-scene__node{min-width:74px;padding:6px;border:1px solid #0ea5e9;border-radius:6px;background:#e0f2fe;color:#0c4a6e;display:flex;flex-direction:column;align-items:center;position:relative}
      .lru-scene__node strong,.lru-scene__node b{font-size:15px}
      .lru-scene__node small{font-size:9px;opacity:.75}
      .lru-scene__node--lru{border-color:#dc2626;background:#fee2e2;color:#7f1d1d}
      .lru-scene__node--focus{box-shadow:0 0 0 3px #f59e0b}
      .lru-scene__node em{font-size:9px;color:#7f1d1d;font-style:normal;margin-top:2px}
      .lru-scene__evicted{margin:6px 0 0;color:#b91c1c;font-weight:700}
      .lru-scene__map{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:4px}
      .lru-scene__map li{display:flex;gap:8px;align-items:center;padding:4px 8px;border:1px solid var(--border);border-radius:4px}
      .lru-scene__map li.is-focus{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .lru-scene__outputs{display:flex;flex-wrap:wrap;gap:4px}
      .lru-scene__out{padding:3px 8px;border:1px solid #86efac;background:#f0fdf4;border-radius:4px;font-weight:700;color:#0f172a;}
      .lru-scene__empty{color:var(--text-muted)}
      .lru-scene__cmd b{font-family:monospace}
    `}</style>
  </div>
}
