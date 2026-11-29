// Unique scene for Frog Jump: stones on a number line, the frog's current stone,
// the jump candidates tried from it, and the recorded (stone, last jump) states.
// Visual limit: only the first 60 stones are drawn as circles; the state lists stay complete.
const VISUAL_STONE_LIMIT = 60

export default function FrogJumpScene({ run, step }) {
  const stones = run.input
  const shown = stones.slice(0, VISUAL_STONE_LIMIT)
  const max = Math.max(1, stones[stones.length - 1])
  const stoneSet = new Set(stones)
  const current = step.pos
  const candidateTarget = step.next
  const rightMostShown = shown[shown.length - 1]

  return <div className="frog-scene">
    <section aria-label="Stone layout">
      <h4>Stones on the river (position {max} at the far right)</h4>
      <div className="frog-track">
        {shown.map(stone => {
          const isStart = stone === 0
          const isEnd = stone === stones[stones.length - 1]
          const isCurrent = stone === current
          const isTarget = stone === candidateTarget
          const cls = ['frog-stone', isStart && 'frog-stone--start', isEnd && 'frog-stone--end',
            isCurrent && 'frog-stone--current', isTarget && 'frog-stone--target'].filter(Boolean).join(' ')
          return <span key={stone} className={cls} style={{ left: `${(stone / max) * 100}%` }} title={`stone ${stone}`}>
            {stone}
          </span>
        })}
      </div>
      {stones.length > VISUAL_STONE_LIMIT && <p className="frog-note">Showing {VISUAL_STONE_LIMIT} of {stones.length} stones (up to position {rightMostShown}).</p>}
      <p className="frog-legend">Labelled text: start 0, end {stones[stones.length - 1]}, current {current ?? '-'}, candidate landing {candidateTarget ?? '-'}.</p>
    </section>

    <section aria-label="Current jump">
      <h4>Current state</h4>
      <p className="frog-line">
        {step.k == null ? 'No last jump yet.'
          : <>At stone <strong>{step.pos}</strong> with last jump <strong>k = {step.k}</strong>. Candidates: {step.k - 1}, {step.k}, {step.k + 1}.</>}
      </p>
      {step.candidate != null && <p className="frog-line">
        Candidate jump <strong>{step.candidate}</strong>{step.next != null ? <> lands at <strong>{step.next}</strong> ({stoneSet.has(step.next) ? 'a stone' : 'no stone'})</> : null}.
      </p>}
    </section>

    <section aria-label="Recorded states">
      <h4>Recorded states ({step.seen.length})</h4>
      <div className="frog-states">
        {step.seen.length === 0 ? <span className="frog-empty">none recorded yet</span>
          : step.seen.map((state, index) => <span key={`${state.pos}:${state.k}`}
            className={index === step.seen.length - 1 && step.phase === 'reach' ? 'frog-state frog-state--new' : 'frog-state'}>
            ({state.pos}, {state.k})
          </span>)}
      </div>
    </section>

    <section aria-label="Stack">
      <h4>Stack (top last)</h4>
      <div className="frog-states">
        {step.stack.length === 0 ? <span className="frog-empty">empty</span>
          : step.stack.map((state, index) => <span key={`${index}-${state.pos}:${state.k}`} className="frog-state">({state.pos}, {state.k})</span>)}
      </div>
    </section>

    <style>{`
      .frog-scene{display:flex;flex-direction:column;gap:12px;font-size:13px}
      .frog-scene h4{margin:0 0 6px;font-size:12px}
      .frog-track{position:relative;height:56px;border:1px solid var(--border);border-radius:8px;background:var(--surface2);margin:0 18px}
      .frog-stone{position:absolute;top:12px;transform:translateX(-50%);min-width:26px;padding:4px 4px;border:2px solid var(--border);border-radius:50%;text-align:center;font-size:10px;font-weight:700;background:var(--surface)}
      .frog-stone--start{border-color:#0284c7;background:#dbeafe;color:#0f172a;}
      .frog-stone--end{border-color:#10b981;background:#d1fae5;color:#0f172a;}
      .frog-stone--target{border-color:#f59e0b;background:#fef3c7;color:#0f172a;}
      .frog-stone--current{border-color:#dc2626;background:#fee2e2;transform:translateX(-50%) scale(1.25);color:#0f172a;}
      .frog-note,.frog-legend{margin:6px 0 0;font-size:11px;color:var(--text-muted)}
      .frog-line{margin:0;color:var(--text)}
      .frog-states{display:flex;gap:4px;flex-wrap:wrap;min-height:30px;padding:6px;border-radius:4px;background:var(--surface)}
      .frog-state{padding:4px 8px;border:1px solid #f59e0b;border-radius:4px;background:#fef3c7;color:#92400e;font-weight:600;font-family:monospace}
      .frog-state--new{border:2px solid #d97706;background:#fde68a;color:#0f172a;}
      .frog-empty{color:var(--text-muted);font-size:12px}
    `}</style>
  </div>
}
