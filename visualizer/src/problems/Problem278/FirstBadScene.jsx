// Unique scene for Problem 278: a version track where badness is hidden until a probe reveals it.
// Implied regions (left of lo are known good, right of hi are known bad) come from the window invariant.
// The track is proportional to version number, so huge n draws the same way as small n.
export default function FirstBadScene({ run, step }) {
  const n = run.input.n
  const pos = version => (n <= 1 ? 0 : ((version - 1) / (n - 1)) * 100)
  const lo = step.lo
  const hi = step.hi

  return <div className="fbv2-scene">
    <section aria-label="Version track">
      <h4>Versions 1 to {n} (badness is hidden until probed)</h4>
      <div className="fbv2-track">
        <div className="fbv2-seg fbv2-seg--good" style={{ left: '0%', width: `${pos(lo)}%` }} title="Known good" />
        <div className="fbv2-seg fbv2-seg--window" style={{ left: `${pos(lo)}%`, width: `${Math.max(0, pos(hi) - pos(lo))}%` }} title="Search window" />
        <div className="fbv2-seg fbv2-seg--bad" style={{ left: `${pos(hi)}%`, width: `${100 - pos(hi)}%` }} title="Known bad (implied)" />
        {step.probes.map((probe, index) => (
          <span key={index} className={`fbv2-probe ${probe.isBad ? 'fbv2-probe--bad' : 'fbv2-probe--good'}`} style={{ left: `${pos(probe.version)}%` }}>
            {probe.version}
          </span>
        ))}
        {step.mid !== null && <span className="fbv2-mid" style={{ left: `${pos(step.mid)}%` }}>mid</span>}
      </div>
      <div className="fbv2-legend">
        <span><i className="fbv2-key fbv2-key--good" /> known good</span>
        <span><i className="fbv2-key fbv2-key--window" /> window</span>
        <span><i className="fbv2-key fbv2-key--bad" /> known bad (implied)</span>
      </div>
    </section>
    <section aria-label="Pointers">
      <h4>Pointers</h4>
      <div className="fbv2-trackers">
        <span>lo <b>{lo}</b></span>
        <span>mid <b>{step.mid ?? '—'}</b></span>
        <span>hi <b>{hi}</b></span>
        <span>API calls <b>{step.apiCalls}</b></span>
      </div>
      {step.isBad !== null && <p className="fbv2-reveal">isBadVersion({step.mid}) = <b>{step.isBad ? 'true' : 'false'}</b></p>}
      {step.output !== null && <p className="fbv2-answer">First bad version: {step.output}</p>}
    </section>
    <style>{`
      .fbv2-scene{display:flex;flex-direction:column;gap:14px}
      .fbv2-scene h4{margin:0 0 6px;font-size:12px}
      .fbv2-track{position:relative;height:44px;margin:26px 8px 24px;border-radius:6px;background:var(--surface);border:1px solid var(--border)}
      .fbv2-seg{position:absolute;top:0;bottom:0}
      .fbv2-seg--good{background:#dbeafe;color:#0f172a;}
      .fbv2-seg--window{background:#fde68a;color:#0f172a;}
      .fbv2-seg--bad{background:#fecaca;color:#0f172a;}
      .fbv2-probe{position:absolute;top:-22px;transform:translateX(-50%);font-size:11px;padding:1px 4px;border-radius:3px;color:#111827;background:#e5e7eb}
      .fbv2-probe--good{background:#bfdbfe;color:#0f172a;}
      .fbv2-probe--bad{background:#fca5a5;color:#0f172a;}
      .fbv2-mid{position:absolute;bottom:-20px;transform:translateX(-50%);font-size:11px;font-weight:700;color:#b45309}
      .fbv2-legend{display:flex;gap:12px;flex-wrap:wrap;font-size:11px;color:var(--text-muted)}
      .fbv2-key{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px;vertical-align:middle}
      .fbv2-key--good{background:#dbeafe;color:#0f172a;}.fbv2-key--window{background:#fde68a;color:#0f172a;}.fbv2-key--bad{background:#fecaca;color:#0f172a;}
      .fbv2-trackers{display:flex;gap:14px;flex-wrap:wrap;font-size:12px}
      .fbv2-reveal,.fbv2-answer{margin:6px 0 0;font-size:12px}
      .fbv2-answer{font-weight:700}
    `}</style>
  </div>
}
