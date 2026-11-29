import PointerRail from '../../components/shared/PointerRail';

// Unique scene for Problem 31: the array with the pivot i, the successor j, and the reversed suffix.
// It reads only the frame it is given, so seeking backward needs no history.
export default function NextPermutationScene({ step }) {
  const values = step.nums
  const suffixStart = step.reverseStart
  const roleAt = index => {
    if (step.i === index) return 'np-pivot'
    if (step.swapJ === index) return 'np-swap'
    if (step.j === index && step.i !== index) return 'np-scan'
    if (suffixStart >= 0 && index >= suffixStart) return 'np-reversed'
    return ''
  }
  return <div className="np-scene">
    <PointerRail
      title="nums"
      values={values}
      pointers={[
        { id: 'pivot', label: 'i (pivot)', index: step.i ?? -1, tone: 'warning' },
        { id: 'swap', label: 'j (successor)', index: step.j ?? -1, tone: 'info' },
      ]}
      roleAt={roleAt}
    />
    <div className="np-legend" aria-label="Legend">
      <span className="np-leg np-leg--pivot">■ pivot i (label, not only colour)</span>
      <span className="np-leg np-leg--scan">■ scanning j</span>
      <span className="np-leg np-leg--swap">■ swapped with pivot</span>
      <span className="np-leg np-leg--reversed">■ reversed suffix (from index {suffixStart >= 0 ? suffixStart : '—'})</span>
    </div>
    <p className="np-status" role="status">
      {step.i >= 0 ? `Pivot index ${step.i}.` : 'No pivot yet (or none exists).'}
      {step.j >= 0 && step.j !== step.i ? ` Successor index ${step.j}.` : ''}
    </p>
    <style>{`
      .np-scene{display:flex;flex-direction:column;gap:10px}
      .np-legend{display:flex;flex-wrap:wrap;gap:10px;font-size:12px}
      .np-leg--pivot{color:#b45309}
      .np-leg--scan{color:#0369a1}
      .np-leg--swap{color:#be123c}
      .np-leg--reversed{color:#15803d}
      .np-status{margin:0;font-size:12px;color:var(--text-muted)}
      .np-scene .pointer-rail .np-pivot{box-shadow:inset 0 0 0 3px #d97706;background:#fef3c7;color:#0f172a;}
      .np-scene .pointer-rail .np-swap{box-shadow:inset 0 0 0 3px #e11d48;background:#ffe4e6;color:#0f172a;}
      .np-scene .pointer-rail .np-scan{box-shadow:inset 0 0 0 2px #0284c7}
      .np-scene .pointer-rail .np-reversed{background:#dcfce7;color:#0f172a;}
    `}</style>
  </div>
}
