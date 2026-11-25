import PointerRail from '../../components/shared/PointerRail'

// Unique scene for Problem 330: the sorted-input pointer, the covered prefix [1, miss - 1] against the target n,
// and the list of patch values added so far. It reads only the frame it is given.
export default function PatchingArrayScene({ run, step }) {
  const { nums, n } = run.input
  const covered = step.covered
  const share = Math.min(1, covered / n)
  const pointers = step.index < nums.length ? [{ id: 'i', label: 'i', index: step.index, tone: 'primary' }] : []
  return <div className="patching-scene">
    <PointerRail
      title="Sorted input pointer"
      values={nums}
      pointers={pointers}
      note={`covered range [1, ${covered}] · patches ${step.patches}`}
    />
    <section aria-label="Coverage of target range">
      <h4>Coverage of [1, {n}]</h4>
      <div className="patching-bar" role="img" aria-label={`covered through ${Math.min(covered, n)} of ${n}`}>
        <div className="patching-bar-fill" style={{ width: `${(share * 100).toFixed(2)}%` }} />
      </div>
      <p className="patching-text">
        Covered through {Math.min(covered, n)} of {n}{covered >= n ? ' (complete)' : ''}. miss = {step.miss}.
      </p>
    </section>
    <section aria-label="Patches added">
      <h4>Patches added ({step.patchValues.length})</h4>
      <div className="patching-chips">
        {step.patchValues.length === 0
          ? <span className="patching-empty">none yet</span>
          : step.patchValues.map((value, index) => (
            <span key={`${index}-${value}`} className={`patching-chip${step.phase === 'patch' && index === step.patchValues.length - 1 ? ' patching-chip--new' : ''}`}>{value}</span>
          ))}
      </div>
    </section>
    <style>{`
      .patching-scene{display:flex;flex-direction:column;gap:12px}
      .patching-scene h4{margin:0 0 6px;font-size:12px}
      .patching-bar{height:18px;border:1px solid var(--border);border-radius:4px;background:var(--surface);overflow:hidden}
      .patching-bar-fill{height:100%;background:#14b8a6;transition:width .25s}
      .patching-text{margin:6px 0 0;font-size:12px;color:var(--text-muted)}
      .patching-chips{display:flex;flex-wrap:wrap;gap:6px;min-height:30px}
      .patching-chip{padding:4px 10px;border:1px solid #14b8a6;border-radius:4px;background:#ccfbf1;color:#115e59;font-family:monospace;font-weight:700}
      .patching-chip--new{box-shadow:0 0 0 2px #14b8a6}
      .patching-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
