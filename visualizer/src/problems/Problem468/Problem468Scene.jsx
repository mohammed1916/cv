// Visual for IP validation: the family decision, the split groups, and the group checks.
export default function Problem468Scene({ run, step }) {
  const groups = step.groups ?? []
  const separator = step.family === 'IPv6' ? ':' : '.'
  const checked = step.phase === 'group' || step.phase === 'verdict'
  const familyLabel = step.family ?? 'not yet chosen'

  return (
    <div className="ip-scene">
      <section aria-label="Query string">
        <h4>Query "{run.input}"</h4>
        <p className="ip-family">Family: <strong>{familyLabel}</strong></p>
      </section>

      {groups.length > 0 && (
        <section aria-label="Groups">
          <h4>Groups split on '{separator}' ({groups.length})</h4>
          <div className="ip-groups">
            {groups.map((group, index) => {
              const isCurrent = step.groupIndex === index && step.phase === 'group'
              const failed = isCurrent && step.groupOk === false
              const passed = checked && !failed && (step.groupIndex === undefined ? false : index <= step.groupIndex)
              const cls = failed ? 'ip-group--bad' : isCurrent ? 'ip-group--current' : passed ? 'ip-group--ok' : ''
              return (
                <span key={index} className={`ip-group ${cls}`}>
                  <small>{index}</small>{group === '' ? '(empty)' : group}
                </span>
              )
            })}
          </div>
        </section>
      )}

      <section aria-label="Verdict" className="ip-verdict">
        <span>Result</span>
        <strong>{step.phase === 'verdict' ? run.result : '–'}</strong>
      </section>

      <p role="status" className="ip-message">{step.message}</p>

      <style>{`
        .ip-scene{display:flex;flex-direction:column;gap:12px}
        .ip-scene h4{margin:0 0 6px;font-size:12px}
        .ip-family{margin:0;font-size:13px}
        .ip-groups{display:flex;gap:6px;flex-wrap:wrap}
        .ip-group{display:inline-flex;flex-direction:column;align-items:center;min-width:44px;padding:6px 8px;border:2px solid var(--border);border-radius:4px;font-family:monospace;font-weight:700;background:var(--surface2);word-break:break-all}
        .ip-group small{font-size:10px;font-weight:400;color:var(--text-muted)}
        .ip-group--current{background:#fef08a;border-color:#eab308;color:#854d0e}
        .ip-group--ok{background:#d1fae5;border-color:#10b981;color:#047857}
        .ip-group--bad{background:#fee2e2;border-color:#dc2626;color:#991b1b}
        .ip-verdict{display:flex;justify-content:space-between;align-items:center;padding:10px;border:1px solid var(--border);border-radius:6px;font-size:12px}
        .ip-verdict strong{font-size:18px;color:#0c865d}
        .ip-message{font-size:12px;margin:0;padding:8px;border-radius:4px;background:var(--surface)}
      `}</style>
    </div>
  )
}
