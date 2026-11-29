import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 33: the rotated array with lo, mid and hi, the search window, the
// sorted-half badge and the range test. It reads only the frame it is given.
export default function SearchInRotatedSortedArrayScene({ run, step }) {
  const { nums, target } = run.input
  const windowOpen = step.lo <= step.hi
  const halfLabel = step.half === 'left' ? 'Left half sorted' : step.half === 'right' ? 'Right half sorted' : 'Half not checked yet'
  const rangeLabel = step.inRange === null ? '' : step.inRange ? 'Target is inside the sorted range' : 'Target is outside the sorted range'
  return <div className="sirs-scene">
    <div className="sirs-head">
      <span className="sirs-target">target = {target}</span>
      <span className={`sirs-half${step.half ? ` sirs-half--${step.half}` : ''}`}>{halfLabel}</span>
      {rangeLabel && <span className="sirs-range">{rangeLabel}</span>}
    </div>
    <PointerRail
      title="nums (indices)"
      values={nums}
      range={windowOpen ? { start: step.lo, end: step.hi } : null}
      pointers={[
        { id: 'lo', label: 'lo', index: step.lo < nums.length ? step.lo : -1, tone: 'info' },
        { id: 'mid', label: 'mid', index: step.mid, tone: 'warning' },
        { id: 'hi', label: 'hi', index: step.hi >= 0 ? step.hi : -1, tone: 'primary' },
      ]}
      roleAt={index => (step.result !== null && step.found && index === step.result ? 'sirs-hit' : '')}
    />
    <p className="sirs-caption" role="status">
      {windowOpen ? `Window ${step.lo}..${step.hi}.` : 'Window empty: lo is past hi.'}
      {step.mid >= 0 ? ` nums[mid] = ${step.midValue}.` : ''}
    </p>
    <style>{`
      .sirs-scene{display:flex;flex-direction:column;gap:10px}
      .sirs-head{display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:12px}
      .sirs-target,.sirs-half,.sirs-range{padding:3px 8px;border-radius:4px;border:1px solid var(--border)}
      .sirs-target{font-family:monospace;font-weight:700}
      .sirs-half--left{background:#e0f2fe;border-color:#0ea5e9;color:#0f172a;}
      .sirs-half--right{background:#fef3c7;border-color:#f59e0b;color:#0f172a;}
      .sirs-range{color:var(--text-muted)}
      .sirs-scene .pointer-rail .sirs-hit{box-shadow:inset 0 0 0 3px #22c55e;background:#dcfce7;color:#0f172a;}
      .sirs-caption{margin:0;font-size:12px;color:var(--text-muted)}
    `}</style>
  </div>
}
