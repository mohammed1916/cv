import { sortedProjects } from './algorithm'

// Unique scene for Problem 502: capital and round, projects sorted by capital (affordable ones lit),
// and the pool of admitted profits with the largest on top. It reads only the step it is given.
export default function IPOScene({ run, step }) {
  const projects = sortedProjects(run.input)
  const k = run.input.k
  const capitalNow = step.w
  const admittedCount = step.admitted
  return <div className="ipo-scene">
    <div className="ipo-stats">
      <div className="ipo-stat"><span>Capital (w)</span><strong>{capitalNow}</strong></div>
      <div className="ipo-stat"><span>Round</span><strong>{step.round}/{k}</strong></div>
      {step.picked !== null && <div className="ipo-stat ipo-stat--pick"><span>Picked profit</span><strong>+{step.picked}</strong></div>}
    </div>
    <section aria-label="Projects sorted by capital">
      <h4>Projects sorted by capital ({admittedCount} admitted)</h4>
      <div className="ipo-projects">
        {projects.map((project, index) => {
          const affordable = project.capital <= capitalNow
          const admitted = index < admittedCount
          const className = ['ipo-project', affordable ? 'ipo-project--ok' : 'ipo-project--locked', admitted && 'ipo-project--admitted']
            .filter(Boolean).join(' ')
          return <div key={index} className={className}>
            <span>c={project.capital}</span><span>p={project.profit}</span>
            <small>{admitted ? 'admitted' : affordable ? 'affordable' : 'locked'}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Pool of admitted profits">
      <h4>Pool of profits (largest first)</h4>
      <div className="ipo-pool">
        {step.available.length === 0 ? <span className="ipo-empty">empty</span>
          : step.available.map((profit, index) => <span key={`${index}-${profit}`} className={index === 0 ? 'ipo-pool-item ipo-pool-item--top' : 'ipo-pool-item'}>{profit}</span>)}
      </div>
    </section>
    {step.phase === 'done' && <div className="ipo-result" role="status">Final capital = {step.w}</div>}
    <style>{`
      .ipo-scene{display:flex;flex-direction:column;gap:12px}
      .ipo-scene h4{margin:0 0 6px;font-size:12px}
      .ipo-stats{display:flex;gap:8px;flex-wrap:wrap}
      .ipo-stat{flex:1;min-width:110px;padding:8px;border:1px solid var(--border);border-radius:6px;display:flex;flex-direction:column;gap:2px}
      .ipo-stat span{font-size:11px;color:var(--text-muted)}
      .ipo-stat strong{font-size:18px;font-family:monospace}
      .ipo-stat--pick strong{color:#15803d}
      .ipo-projects{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:6px}
      .ipo-project{display:flex;flex-direction:column;gap:2px;padding:6px;border:1px solid var(--border);border-radius:4px;font-family:monospace;font-size:12px;opacity:.6}
      .ipo-project small{font-family:inherit;font-size:10px;color:var(--text-muted)}
      .ipo-project--ok{opacity:1;border-color:#0ea5e9;background:#e0f2fe;color:#0f172a;}
      .ipo-project--admitted{border-color:#16a34a;background:#dcfce7;color:#0f172a;}
      .ipo-pool{display:flex;gap:6px;flex-wrap:wrap;min-height:34px;padding:6px;border-radius:4px;background:var(--surface)}
      .ipo-pool-item{padding:6px 10px;border:1px solid #8b5cf6;border-radius:4px;background:#ede9fe;font-family:monospace;font-weight:700;color:#0f172a;}
      .ipo-pool-item--top{outline:2px solid #f59e0b;outline-offset:1px}
      .ipo-empty{color:var(--text-muted);font-size:12px}
      .ipo-result{padding:10px;border:2px solid #16a34a;border-radius:6px;text-align:center;font-weight:700;color:#15803d}
    `}</style>
  </div>
}
