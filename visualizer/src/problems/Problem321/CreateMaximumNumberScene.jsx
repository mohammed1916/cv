import { StackLane } from '../../components/shared'

// Unique scene for Problem 321: both source arrays, the monotonic-stack picks for the current split,
// the merged candidate with each digit's source, and the best answer so far.
export default function CreateMaximumNumberScene({ step }) {
  const hasSplit = step.candidate !== null
  return <div className="cmn-scene">
    <section aria-label="Source arrays">
      <div className="cmn-row"><span className="cmn-label">nums1</span>{step.nums1.map((digit, index) => <b key={`a-${index}`} className="cmn-digit">{digit}</b>)}</div>
      <div className="cmn-row"><span className="cmn-label">nums2</span>{step.nums2.map((digit, index) => <b key={`b-${index}`} className="cmn-digit">{digit}</b>)}</div>
    </section>
    {hasSplit && <>
      <div className="cmn-split">Split: {step.take1} from nums1 + {step.take2} from nums2 (k = {step.k})</div>
      <StackLane title="pickMax(nums1)" items={step.chosen1} note="monotonic stack result" />
      <StackLane title="pickMax(nums2)" items={step.chosen2} note="monotonic stack result" />
      <div className="cmn-merge" aria-label="Merged candidate">
        <span className="cmn-label">merged</span>
        {step.candidate.map((digit, index) => <b key={`m-${index}`} className={`cmn-digit cmn-digit--src${step.sources[index]}`} title={`from nums${step.sources[index]}`}>{digit}</b>)}
        <span className="cmn-note">blue = nums1, amber = nums2</span>
      </div>
    </>}
    <div className={`cmn-best${step.replacesBest ? ' cmn-best--new' : ''}`}>
      <span className="cmn-label">best</span>
      <code>{step.best.length ? step.best.join('') : '—'}</code>
    </div>
    <style>{`
      .cmn-scene{display:flex;flex-direction:column;gap:10px;font-size:12px}
      .cmn-row,.cmn-merge{display:flex;gap:4px;align-items:center;flex-wrap:wrap}
      .cmn-label{min-width:56px;color:var(--text-muted);font-weight:600}
      .cmn-digit{display:inline-flex;align-items:center;justify-content:center;min-width:24px;height:26px;padding:0 4px;border-radius:4px;background:#e2e8f0;color:#0f172a;font:700 13px monospace}
      .cmn-digit--dim{opacity:.55}
      .cmn-digit--src1{background:#bfdbfe;color:#1e3a8a}
      .cmn-digit--src2{background:#fde68a;color:#78350f}
      .cmn-split{padding:6px 8px;border-radius:4px;background:rgba(14,165,233,.1);border:1px solid rgba(14,165,233,.35);font-weight:600}
      .cmn-note{color:var(--text-muted);font-size:11px;margin-left:6px}
      .cmn-best{display:flex;gap:6px;align-items:center;padding:6px 8px;border-radius:4px;border:1px solid rgba(148,163,184,.4)}
      .cmn-best code{font:700 14px monospace}
      .cmn-best--new{border-color:#22c55e;background:rgba(34,197,94,.12)}
    `}</style>
  </div>
}
