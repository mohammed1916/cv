import './KillProcessScene.css'

// Process hierarchy, children map, DFS call stack and killed list. Reads only the current frame (step) and the run.
// The hierarchy is derived from the parsed input (static); everything that changes comes from the frame.

function buildHierarchy(pid, ppid) {
  const children = new Map()
  const known = new Set(pid)
  pid.forEach((child, i) => {
    if (!children.has(ppid[i])) children.set(ppid[i], [])
    children.get(ppid[i]).push(child)
  })
  const roots = pid.filter((child, i) => !known.has(ppid[i]))
  return { children, roots }
}

function PhaseBadge({ phase }) {
  return <span className={`kp-phase-badge ${phase || 'ready'}`}>{(phase || 'ready').replaceAll('-', ' ')}</span>
}

function ProcessNode({ processId, step, children, visited }) {
  if (visited.has(processId)) return null
  const nextVisited = new Set(visited)
  nextVisited.add(processId)
  const childList = children.get(processId) ?? []
  const isCurrent = step?.currentProcess === processId
  const isKilled = (step?.killedOrder ?? []).includes(processId)
  const isNext = step?.nextChild === processId
  return (
    <div className="kp-tree-branch">
      <div className={['kp-process-node', isKilled ? 'killed' : '', isCurrent ? 'current' : '', isNext ? 'next' : ''].filter(Boolean).join(' ')}>
        <span className="kp-process-label">PID</span>
        <strong>{processId}</strong>
        {isCurrent && <span className="kp-process-state">{step?.phase === 'kill' ? 'kill' : step?.phase === 'cascade' ? 'scan children' : 'active'}</span>}
      </div>
      {childList.length > 0 && (
        <div className="kp-tree-children">
          {childList.map(child => (
            <div className="kp-tree-child" key={child}>
              <span className="kp-tree-edge" />
              <ProcessNode processId={child} step={step} children={children} visited={nextVisited} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

function ChildrenMap({ pid, step, children }) {
  const rows = pid.filter(parent => (children.get(parent) ?? []).length > 0 || parent === step?.currentProcess)
  const live = new Map((step?.childrenSnapshot ?? []).map(entry => [entry.parent, entry.children]))
  return (
    <div className="kp-map">
      <div className="kp-section-heading">
        <div><strong>Children map</strong><span>parent PID to direct child PIDs (built so far)</span></div>
        <code>children</code>
      </div>
      <div className="kp-map-list">
        {rows.map(parent => {
          const list = live.get(parent) ?? []
          return (
            <div key={parent} className={`kp-map-row ${step?.currentProcess === parent ? 'active' : ''}`}>
              <code>{parent}</code>
              <span className="kp-map-arrow">→</span>
              <div className="kp-map-values">
                {list.length > 0
                  ? list.map(child => <span key={child} className={step?.nextChild === child ? 'next' : ''}>{child}</span>)
                  : <em>none yet</em>}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default function KillProcessScene({ run, step }) {
  const pid = run?.input?.pid ?? []
  const ppid = run?.input?.ppid ?? []
  const kill = run?.input?.kill
  const { children, roots } = buildHierarchy(pid, ppid)
  const stack = step?.callStack ?? []
  const killed = step?.killedOrder ?? []

  return (
    <div className="kp-panel-body" style={{ height: '100%', overflow: 'auto' }}>
      <div className="kp-hero">
        <div>
          <span className="kp-eyebrow">Cascade starts at</span>
          <strong className="kp-kill-target">PID {kill}</strong>
        </div>
        <div className="kp-hero-result">
          <span>Killed</span>
          <strong>{killed.length}</strong>
          <span>/ {pid.length}</span>
        </div>
      </div>

      <div className="kp-status-card">
        <PhaseBadge phase={step?.phase} />
        <span>{step?.message ?? 'Press Play or Step Forward to begin the DFS cascade.'}</span>
      </div>

      <div className="kp-legend">
        <div className="kp-legend-item"><span className="kp-legend-dot current" /><span>Current DFS process</span></div>
        <div className="kp-legend-item"><span className="kp-legend-dot killed" /><span>Killed</span></div>
        <div className="kp-legend-item"><span className="kp-legend-dot next" /><span>Next child</span></div>
      </div>

      <section className="kp-section">
        <div className="kp-section-heading"><div><strong>Process hierarchy</strong><span>Parent to child relationships from ppid</span></div></div>
        <div className="kp-tree-viewport">
          <div className="kp-tree">
            {roots.map(root => <ProcessNode key={root} processId={root} step={step} children={children} visited={new Set()} />)}
          </div>
        </div>
      </section>

      <ChildrenMap pid={pid} step={step} children={children} />

      <section className="kp-section">
        <div className="kp-section-heading">
          <div><strong>Killed processes</strong><span>DFS discovery order</span></div>
          <span className="kp-section-count">{killed.length}</span>
        </div>
        <div className="kp-killed-list">
          {killed.map((processId, index) => (
            <span key={`${processId}-${index}`} className="kp-killed-chip"><small>{index + 1}</small>PID {processId}</span>
          ))}
          {killed.length === 0 && <span className="kp-muted">No process has been killed yet.</span>}
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-section-heading">
          <div><strong>Active DFS calls</strong><span>Recursive path from PID {kill}</span></div>
          <span className="kp-section-count">{stack.length}</span>
        </div>
        <div className="kp-stack">
          {stack.map((frame, index) => {
            const isTop = index === stack.length - 1
            const remaining = frame.children.slice(frame.childIndex ?? 0)
            return (
              <div key={`${frame.processId}-${index}`} className={`kp-stack-frame ${isTop ? 'top' : ''}`}>
                <div className="kp-stack-frame-header">
                  <div><span className="kp-stack-depth">depth {index}</span> <strong>dfs({frame.processId})</strong></div>
                  {isTop && <span className="kp-stack-active">executing</span>}
                </div>
                <div className="kp-stack-details">
                  <div><span>parent</span><strong>{frame.parentProcess ?? 'root call'}</strong></div>
                  <div><span>children</span><strong>{`[${frame.children.join(', ')}]`}</strong></div>
                  <div><span>remaining</span><strong>{`[${remaining.join(', ')}]`}</strong></div>
                </div>
                <div className="kp-stack-state">
                  {frame.state === 'entered' && 'The DFS call has just been entered.'}
                  {frame.state === 'killed' && `PID ${frame.processId} has been added to the killed result.`}
                  {frame.state === 'visiting-child' && 'Preparing a recursive call for the next child.'}
                  {frame.state === 'resumed' && 'A child call returned. Continue scanning the remaining children.'}
                  {frame.state === 'returning' && 'All children are complete. This frame is about to return.'}
                </div>
              </div>
            )
          })}
          {stack.length === 0 && (
            <div className="kp-empty-state compact">{step?.phase === 'done' ? 'DFS has returned completely. The call stack is empty.' : 'No DFS call is active yet.'}</div>
          )}
        </div>
      </section>

      <section className="kp-section">
        <div className="kp-section-heading"><div><strong>Result being built</strong><span>Processes discovered by DFS</span></div></div>
        <div className="kp-result-box">
          <code>[{killed.join(', ')}]</code>
          {step?.done && <span className="kp-result-complete">returned</span>}
        </div>
      </section>
    </div>
  )
}
