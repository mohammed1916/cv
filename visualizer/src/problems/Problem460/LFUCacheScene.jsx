// Unique scene for LFU Cache: keys grouped into frequency columns (oldest first within a column),
// the minimum frequency, the operation in progress, and the outputs of every get so far.
// Reads only the frame it is given.
export default function LFUCacheScene({ run, step }) {
  const { groups, minFreq, capacity, size, op, activeKey, evicted } = step
  const isEvictionFrame = step.phase === 'evict'
  return <div className="lfu-scene">
    <div className="lfu-tiles">
      <div className="lfu-tile"><span>Operation</span><strong>{op ?? '-'}</strong></div>
      <div className="lfu-tile"><span>Size / capacity</span><strong>{size} / {capacity}</strong></div>
      <div className="lfu-tile"><span>min frequency</span><strong>{minFreq}</strong></div>
      <div className="lfu-tile"><span>Output</span><strong>{step.output !== undefined ? String(step.output) : '-'}</strong></div>
    </div>
    <section aria-label="Cache grouped by frequency">
      <h4>Cache by frequency (oldest first in each column)</h4>
      {groups.length === 0 ? <p className="lfu-empty">The cache is empty.</p> : (
        <div className="lfu-columns">
          {groups.map(group => (
            <div key={group.freq} className={`lfu-col${group.freq === minFreq ? ' lfu-col--min' : ''}`}>
              <div className="lfu-col-head">freq {group.freq}{group.freq === minFreq ? ' (min)' : ''}</div>
              {group.keys.map((entry, index) => {
                const active = entry.key === activeKey
                const cls = ['lfu-entry', active ? 'lfu-entry--active' : '', index === 0 && group.freq === minFreq && isEvictionFrame ? 'lfu-entry--victim' : ''].join(' ')
                return <div key={entry.key} className={cls}>
                  <span>key {entry.key}</span>
                  <span>val {entry.val}</span>
                  {index === 0 && group.freq === minFreq && <em>oldest</em>}
                </div>
              })}
            </div>
          ))}
        </div>
      )}
      {evicted !== null && evicted !== undefined && <p className="lfu-evicted">{isEvictionFrame ? 'Evicting' : 'Evicted'} key {evicted}.</p>}
    </section>
    <section aria-label="Outputs of get so far">
      <h4>Outputs</h4>
      <div className="lfu-outputs">
        {step.outputs.length === 0 ? <span className="lfu-empty">none yet</span>
          : step.outputs.map((value, index) => <span key={index} className={`lfu-out${value === -1 ? ' lfu-out--miss' : ''}`}>{value}</span>)}
      </div>
    </section>
    <style>{`
      .lfu-scene{display:flex;flex-direction:column;gap:12px}
      .lfu-scene h4{margin:0 0 6px;font-size:12px}
      .lfu-tiles{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px}
      .lfu-tile{padding:8px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:2px}
      .lfu-tile span{font-size:10px;color:var(--text-muted)}
      .lfu-tile strong{font-size:13px}
      .lfu-columns{display:flex;gap:8px;flex-wrap:wrap;align-items:flex-start}
      .lfu-col{min-width:110px;padding:6px;border:1px solid #9ca3af;border-radius:6px;background:#f9fafb;display:flex;flex-direction:column;gap:4px;color:#0f172a;}
      .lfu-col--min{border-color:#d97706;background:#fffbeb;color:#0f172a;}
      .lfu-col-head{font-size:11px;font-weight:700}
      .lfu-entry{display:flex;gap:6px;align-items:center;padding:4px 6px;border:1px solid #d1d5db;border-radius:4px;background:#fff;font-size:12px;color:#0f172a;}
      .lfu-entry--active{border:2px solid #2563eb;background:#dbeafe;color:#0f172a;}
      .lfu-entry--victim{border:2px dashed #dc2626;background:#fee2e2;color:#0f172a;}
      .lfu-entry em{font-size:10px;color:#92400e;margin-left:auto}
      .lfu-evicted{font-size:12px;font-weight:700;color:#b91c1c;margin:6px 0 0}
      .lfu-outputs{display:flex;gap:4px;flex-wrap:wrap;min-height:30px}
      .lfu-out{padding:4px 8px;border:1px solid #86efac;border-radius:4px;background:#f0fdf4;color:#15803d;font-weight:700}
      .lfu-out--miss{border-color:#fca5a5;background:#fef2f2;color:#b91c1c}
      .lfu-empty{font-size:12px;color:var(--text-muted);margin:0}
    `}</style>
  </div>
}
