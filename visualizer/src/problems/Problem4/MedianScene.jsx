import { Fragment } from 'react';
// Unique scene for Problem 4: the two sorted tapes, the binary-search window on the searched tape,
// the cut lines on both tapes, and the four boundary values that decide the cut.
// It reads only the run and the frame, so stepping backward needs no history.
const show = value => (value === null || value === undefined ? "—" : value === Number.NEGATIVE_INFINITY ? '−∞' : value === Number.POSITIVE_INFINITY ? '+∞' : String(value))

function Tape({ title, subtitle, values, cut, low, high, tone }) {
  return <div className={`med-tape med-tape--${tone}`}>
    <div className="med-tape-head"><span>{title}</span><span className="med-tape-sub">{subtitle}</span></div>
    <div className="med-tape-cells">
      {values.length === 0 && <span className="med-empty">empty</span>}
      {values.map((value, index) => {
        const divider = cut !== null && index === cut ? <span key={`cut-${index}`} className="med-cut-mark" aria-hidden="true" /> : null
        const isLeft = cut !== null && index < cut
        const inWindow = low !== null && index >= low && index <= high
        const cls = ['med-cell', isLeft ? 'med-cell--left' : cut !== null ? 'med-cell--right' : '', inWindow ? 'med-cell--window' : ''].join(' ')
        return <Fragment key={index}>{divider}<span className={cls}><i>{index}</i><b>{value}</b></span></Fragment>
      })}
      {cut !== null && cut >= values.length && <span className="med-cut-mark" aria-hidden="true" />}
    </div>
    {cut !== null && <div className="med-cut-label">cut = {cut} (left side holds {cut} value{cut === 1 ? '' : 's'})</div>}
  </div>
}

export default function MedianScene({ run, step }) {
  const { nums1, nums2 } = run.input
  const A = step.swapped ? nums2 : nums1
  const B = step.swapped ? nums1 : nums2
  const hasCut = step.cutA !== null
  const conditionText = (ok) => (ok === null ? '—' : ok ? 'pass' : 'fail')

  return <div className="med-scene">
    <div className="med-note">
      Binary search runs on <b>{step.searchName}</b> (A). The cut in <b>{step.otherName}</b> (B) is derived, not searched.
      {step.swapped && <span> The arrays were swapped because nums1 is longer.</span>}
    </div>

    <Tape title={`A = ${step.searchName}`} subtitle="searched" values={A} cut={hasCut ? step.cutA : null}
      low={hasCut || step.phase === 'init' ? step.low : null} high={hasCut || step.phase === 'init' ? step.high : null} tone="a" />
    <Tape title={`B = ${step.otherName}`} subtitle="derived cut" values={B} cut={hasCut ? step.cutB : null} low={null} high={null} tone="b" />

    <div className="med-board">
      <div className={`med-row ${conditionText(step.conditionA)}`}>
        <span>leftA <b>{show(step.leftA )}</b></span>
        <span>must be ≤ rightB <b>{show(step.rightB )}</b></span>
        <span className="med-state">{conditionText(step.conditionA)}</span>
      </div>
      <div className={`med-row ${conditionText(step.conditionB)}`}>
        <span>leftB <b>{show(step.leftB )}</b></span>
        <span>must be ≤ rightA <b>{show(step.rightA )}</b></span>
        <span className="med-state">{conditionText(step.conditionB)}</span>
      </div>
    </div>

    <div className="med-window">low = {step.low} · high = {step.high} · m = {step.m} · n = {step.n} · total = {step.total}</div>
    {step.answer !== null && <div className="med-answer">Median = {step.answer}</div>}
    <p className="med-message">{step.message}</p>

    <style>{`
      .med-scene{display:flex;flex-direction:column;gap:12px}
      .med-note{font-size:12px;color:var(--text-muted)}
      .med-tape{border:1px solid var(--border);border-radius:8px;padding:8px}
      .med-tape--a{border-color:#64748b}
      .med-tape--b{border-color:#94a3b8}
      .med-tape-head{display:flex;justify-content:space-between;font-size:13px;font-weight:600}
      .med-tape-sub{font-weight:400;font-size:12px;color:var(--text-muted)}
      .med-tape-cells{display:flex;gap:4px;align-items:stretch;overflow-x:auto;padding:6px 2px 10px;-webkit-overflow-scrolling:touch}
      .med-cell{flex:0 0 auto;display:flex;flex-direction:column;align-items:center;min-width:34px;padding:3px 5px;border-radius:5px;background:#f8fafc;border:1px solid #e2e8f0;font-family:monospace;color:#0f172a;}
      .med-cell i{font-style:normal;font-size:10px;color:#0f172a}
      .med-cell b{font-size:14px}
      .med-cell--left{background:#e0f2fe;color:#0f172a;}
      .med-cell--right{background:#fef9c3;color:#0f172a;}
      .med-cell--window{outline:2px solid #6366f1}
      .med-cut-mark{flex:0 0 3px;align-self:stretch;border-radius:2px;background:#dc2626}
      .med-cut-label{font-size:12px;font-family:monospace;color:var(--text-muted)}
      .med-empty{font-size:12px;color:var(--text-muted)}
      .med-board{display:flex;flex-direction:column;gap:6px}
      .med-row{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr) auto;overflow-wrap:anywhere;gap:8px;padding:6px 8px;border-radius:6px;border:1px solid var(--border);font-size:13px;font-family:monospace}
      .med-row.pass{background:#f0fdf4;color:#0f172a;}
      .med-row.fail{background:#fef2f2;color:#0f172a;}
      .med-state{font-weight:700}
      .med-window{font-size:12px;font-family:monospace;color:var(--text-muted)}
      .med-answer{font-size:18px;font-weight:700}
      .med-message{margin:0;font-size:13px}
    `}</style>
  </div>
}
