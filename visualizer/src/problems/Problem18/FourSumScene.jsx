// Unique scene for Problem 18: the sorted values as indexed cells with i, j, l and r markers,
// the current sum against the target, and the quadruplets recorded so far.
// It reads only the frame it is given, so seeking backward needs no history.
export default function FourSumScene({ run, step }) {
  const hasSum = step.sum !== null && step.sum !== undefined
  const verdict = !hasSum ? '' : step.sum === step.target ? `= ${step.target}` : step.sum < step.target ? `< ${step.target}: move l` : `> ${step.target}: move r`
  const markers = [['i', step.i], ['j', step.j], ['l', step.l], ['r', step.r]]

  return <div className="fs4-scene">
    <section aria-label="Sorted values">
      <h4>Sorted values · i, j, l, r</h4>
      <div className="fs4-cells">
        {step.sorted.map((value, index) => {
          const tags = markers.filter(([, at]) => at === index).map(([name]) => name)
          const lifted = tags.length > 0
          return <div key={index} className="fs4-cell-wrap">
            <div className={`fs4-cell${tags.includes('i') ? ' fs4-cell--i' : ''}${tags.includes('j') ? ' fs4-cell--j' : ''}${tags.includes('l') ? ' fs4-cell--l' : ''}${tags.includes('r') ? ' fs4-cell--r' : ''}${lifted ? ' fs4-cell--lift' : ''}${step.phase === 'found' && lifted ? ' fs4-cell--found' : ''}`}>
              {value}
            </div>
            <span className="fs4-index">{index}</span>
            <div className="fs4-tags">{tags.map(name => <span key={name} className={`fs4-tag fs4-tag--${name}`}>{name}</span>)}</div>
          </div>
        })}
      </div>
    </section>

    {hasSum && <div className="fs4-sum">
      <span>nums[i] + nums[j] + nums[l] + nums[r]</span>
      <b>{step.sum}</b>
      <span className="fs4-verdict">{verdict}</span>
    </div>}

    <section aria-label="Quadruplets found">
      <h4>Quadruplets found ({step.result.length})</h4>
      {step.result.length === 0
        ? <span className="fs4-empty">none yet</span>
        : <div className="fs4-list">
          {step.result.map(quad => <span key={quad.join(',')} className="fs4-quad">[{quad.join(', ')}]</span>)}
        </div>}
    </section>

    <style>{`
      .fs4-scene{display:flex;flex-direction:column;gap:12px}
      .fs4-scene h4{margin:0 0 6px;font-size:12px}
      .fs4-cells{display:flex;gap:8px;flex-wrap:wrap;padding-top:14px}
      .fs4-cell-wrap{display:flex;flex-direction:column;align-items:center;gap:2px}
      .fs4-cell{min-width:40px;padding:8px 6px;text-align:center;border:1px solid var(--border);border-radius:6px;font-family:monospace;transition:transform .2s}
      .fs4-cell--lift{transform:translateY(-6px) scale(1.08);font-weight:700}
      .fs4-cell--i{background:#dbeafe;border-color:#2563eb;color:#0f172a;}
      .fs4-cell--j{background:#ede9fe;border-color:#7c3aed;color:#0f172a;}
      .fs4-cell--l{background:#e0f2fe;border-color:#0284c7;color:#0f172a;}
      .fs4-cell--r{background:#fef3c7;border-color:#d97706;color:#0f172a;}
      .fs4-cell--found{background:#dcfce7;border-color:#16a34a;color:#0f172a;}
      .fs4-index{font-size:10px;color:var(--text-muted)}
      .fs4-tags{display:flex;gap:2px;min-height:14px}
      .fs4-tag{font-size:10px;font-weight:700;padding:0 3px;border-radius:3px;color:#111827}
      .fs4-tag--i{background:#bfdbfe;color:#0f172a;}.fs4-tag--j{background:#ddd6fe;color:#0f172a;}.fs4-tag--l{background:#bae6fd;color:#0f172a;}.fs4-tag--r{background:#fde68a;color:#0f172a;}
      .fs4-sum{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:10px;border:1px solid var(--border);border-radius:6px;font-size:12px;font-family:monospace}
      .fs4-sum b{font-size:15px}
      .fs4-verdict{padding:3px 8px;border-radius:4px;background:#f3f4f6;font-weight:600;color:#0f172a;}
      .fs4-list{display:flex;flex-direction:column;gap:6px}
      .fs4-quad{padding:6px 10px;border:1px solid #86efac;border-radius:6px;background:#f0fdf4;color:#15803d;font-family:monospace;font-size:12px}
      .fs4-empty{font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
