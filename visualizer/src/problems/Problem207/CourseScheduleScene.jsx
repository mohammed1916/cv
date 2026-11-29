// Unique scene for Problem 207: the course nodes coloured by DFS state, the current recursion path,
// the prerequisite edges added so far, and the finishing order. It reads only the frame it is given.
const STATE_TEXT = ['unvisited', 'in progress', 'finished']

export default function CourseScheduleScene({ run, step }) {
  const courses = Array.from({ length: step.numCourses }, (_, course) => course)
  const cycle = step.phase === 'cycle' || (step.phase === 'done' && step.result === false)
  return <div className="cs-scene">
    <div className="cs-legend" aria-label="Legend">
      <span className="cs-chip cs-chip--0">unvisited (0)</span>
      <span className="cs-chip cs-chip--1">in progress (1)</span>
      <span className="cs-chip cs-chip--2">finished (2)</span>
    </div>
    <section aria-label="Courses">
      <h4>Courses</h4>
      <div className="cs-nodes">
        {courses.map(course => {
          const current = course === step.node
          const cls = `cs-node cs-node--${step.state[course]}${current ? ' cs-node--current' : ''}${current && cycle ? ' cs-node--cycle' : ''}`
          return <div key={course} className={cls}>
            <strong>{course}</strong>
            <small>{STATE_TEXT[step.state[course]]}</small>
          </div>
        })}
      </div>
    </section>
    <section aria-label="Current path">
      <h4>Current path (in progress)</h4>
      <div className="cs-path">
        {step.stack.length === 0 ? <span className="cs-empty">empty</span>
          : step.stack.map((course, index) => <span key={`${index}-${course}`} className="cs-step">{course}</span>)}
      </div>
    </section>
    <section aria-label="Prerequisite edges">
      <h4>Edges added ({step.added.length} of {run.input.prerequisites.length})</h4>
      <div className="cs-edges">
        {step.added.length === 0 ? <span className="cs-empty">none yet</span>
          : step.added.map(({ course, prereq }) => <span key={`${course}-${prereq}`}
              className={`cs-edge${step.next !== null && course === step.node && prereq === step.next ? ' cs-edge--now' : ''}`}>
              {course} needs {prereq}
            </span>)}
      </div>
    </section>
    <section aria-label="Finishing order">
      <h4>Finished so far</h4>
      <div className="cs-path">
        {step.finished.length === 0 ? <span className="cs-empty">none yet</span>
          : step.finished.map((course, index) => <span key={`${index}-${course}`} className="cs-done">{course}</span>)}
      </div>
    </section>
    {step.phase === 'done' && <p className={`cs-result${step.result ? ' cs-result--yes' : ' cs-result--no'}`} role="status">
      {step.result ? 'All courses can be finished.' : 'Not all courses can be finished: there is a cycle.'}
    </p>}
    <style>{`
      .cs-scene{display:flex;flex-direction:column;gap:12px}
      .cs-scene h4{margin:0 0 6px;font-size:12px}
      .cs-legend{display:flex;flex-wrap:wrap;gap:6px;font-size:12px}
      .cs-chip{padding:3px 8px;border-radius:999px;border:1px solid var(--border)}
      .cs-chip--0{background:var(--tint-grey-bg);color:var(--tint-grey-ink)}
      .cs-chip--1{background:var(--tint-amber-pale-bg);border-color:#f59e0b;color:var(--tint-amber-pale-ink)}
      .cs-chip--2{background:var(--tint-green-bg);border-color:#16a34a;color:var(--tint-green-ink)}
      .cs-nodes{display:flex;flex-wrap:wrap;gap:8px;padding:8px;border-radius:6px;background:var(--surface)}
      .cs-node{display:flex;flex-direction:column;align-items:center;min-width:72px;padding:6px 8px;border:1px solid var(--border);border-radius:8px;font-size:12px}
      .cs-node strong{font-size:16px}
      .cs-node small{font-size:10px;color:var(--text-muted)}
      .cs-node--0{background:var(--tint-grey-bg);color:var(--tint-grey-ink)}
      .cs-node--1{background:var(--tint-amber-pale-bg);border-color:#f59e0b;color:var(--tint-amber-pale-ink)}
      .cs-node--2{background:var(--tint-green-bg);border-color:#16a34a;color:var(--tint-green-ink)}
      .cs-node--current{outline:3px solid #2563eb;outline-offset:1px}
      .cs-node--cycle{outline-color:#dc2626;background:var(--tint-red-bg);color:var(--tint-red-ink)}
      .cs-path,.cs-edges{display:flex;flex-wrap:wrap;gap:6px;min-height:30px;padding:6px;border-radius:6px;background:var(--surface)}
      .cs-step{padding:4px 9px;border-radius:4px;background:#dbeafe;border:1px solid #2563eb;color:#1e40af;font-weight:700}
      .cs-done{padding:4px 9px;border-radius:4px;background:var(--tint-green-bg);border:1px solid #16a34a;color:var(--tint-green-ink);font-weight:700}
      .cs-edge{padding:3px 8px;border-radius:4px;border:1px solid var(--border);font-size:12px}
      .cs-edge--now{background:#fef3c7;border-color:#f59e0b;font-weight:700;color:#0f172a;}
      .cs-empty{font-size:12px;color:var(--text-muted)}
      .cs-result{margin:0;padding:8px;border-radius:6px;font-weight:700;font-size:13px}
      .cs-result--yes{background:var(--tint-green-bg);color:var(--tint-green-ink)}
      .cs-result--no{background:var(--tint-red-bg);color:var(--tint-red-ink)}
      .cs-scene{max-width:100%;min-width:0}
      @media (max-width:420px){
        .cs-nodes{gap:6px;padding:6px}
        .cs-node{min-width:0;flex:1 1 60px;padding:4px 6px}
        .cs-node strong{font-size:14px}
        .cs-node small{overflow-wrap:anywhere}
        .cs-path,.cs-edges,.cs-legend{gap:4px}
        .cs-edge{font-size:11px;overflow-wrap:anywhere;max-width:100%}
        .cs-step,.cs-done{padding:3px 6px}
      }
    `}</style>
  </div>
}
