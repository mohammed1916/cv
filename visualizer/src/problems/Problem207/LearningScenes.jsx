// Scenes for the guided story. Every picture is drawn from authored example inputs or from the trace frames of a run.
import { buildTrace } from './algorithm';
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };
const STATE_LABEL = ['unvisited', 'in progress', 'finished'];
const NODE_R = 16;
const VIEW = 260;
const CENTER = VIEW / 2;
const RING = 92;

// Courses sit on a ring. Node 0 is at the top, and the rest follow clockwise.
function nodePos(index, count) {
  if (count === 1) return { x: CENTER, y: CENTER };
  const angle = -Math.PI / 2 + (2 * Math.PI * index) / count;
  return { x: CENTER + RING * Math.cos(angle), y: CENTER + RING * Math.sin(angle) };
}

// Node fill follows the DFS state: unvisited, in progress, finished.
function stateStyle(state) {
  if (state === 1) return { fill: 'var(--primary)', color: 'var(--on-primary, #fff)' };
  if (state === 2) return { fill: 'var(--success, #2e7d32)', color: '#fff' };
  return { fill: 'var(--surface)', color: 'var(--text)' };
}

// Each pair [course, prereq] is an arrow from the course to the course it needs first.
// node/next mark the edge being followed, path marks the current recursion stack, focus marks an edge the text talks about.
function CourseGraph({ numCourses, edges, state = null, node = null, next = null, path = [], focus = null }) {
  const points = Array.from({ length: numCourses }, (_, index) => nodePos(index, numCourses));
  const hot = (course, prereq) => (node !== null && next !== null && course === node && prereq === next)
    || (focus && focus[0] === course && focus[1] === prereq);
  return <figure aria-label={`Course graph with ${numCourses} courses and ${edges.length} prerequisite arrows`} style={{ margin: '8px 0', display: 'grid', justifyItems: 'center', gap: 6 }}>
    <svg viewBox={`0 0 ${VIEW} ${VIEW}`} width="100%" style={{ maxWidth: 260 }} role="img" aria-label="Courses and prerequisite arrows">
      <defs>
        <marker id="course-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" style={{ fill: 'var(--text)' }} />
        </marker>
      </defs>
      {edges.map(([course, prereq], index) => {
        const from = points[course];
        const to = points[prereq];
        const style = hot(course, prereq)
          ? { stroke: 'var(--primary)', strokeWidth: 3, fill: 'none' }
          : { stroke: 'var(--text)', strokeWidth: 1.5, opacity: 0.55, fill: 'none' };
        if (course === prereq) {
          return <circle key={`edge-${index}`} cx={from.x} cy={from.y - NODE_R - 10} r={9} style={style} />;
        }
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const length = Math.hypot(dx, dy) || 1;
        const ux = dx / length;
        const uy = dy / length;
        return <line key={`edge-${index}`} x1={from.x + ux * NODE_R} y1={from.y + uy * NODE_R}
          x2={to.x - ux * (NODE_R + 4)} y2={to.y - uy * (NODE_R + 4)} style={style} markerEnd="url(#course-arrow)" />;
      })}
      {points.map((point, course) => {
        const current = course === node;
        const onPath = path.includes(course);
        const colours = state ? stateStyle(state[course]) : { fill: 'var(--surface)', color: 'var(--text)' };
        return <g key={`course-${course}`}>
          <circle cx={point.x} cy={point.y} r={NODE_R} style={{
            fill: colours.fill,
            stroke: current ? 'var(--primary)' : onPath ? 'var(--warning, #b8860b)' : 'var(--border)',
            strokeWidth: current ? 4 : onPath ? 2.5 : 1.5,
          }} />
          <text x={point.x} y={point.y} textAnchor="middle" dominantBaseline="central" style={{ fill: colours.color, fontFamily: 'monospace', fontWeight: 700 }}>{course}</text>
        </g>;
      })}
    </svg>
    {state && <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }} aria-label="Course states">
      {state.map((value, course) => <span key={course} style={chip}>{course}: {STATE_LABEL[value]}</span>)}
    </div>}
  </figure>;
}

// Runs the trace for one authored example and states the answer for it, with the example drawn as a graph.
function ExampleAnswer({ example, focus = null }) {
  const { result } = buildTrace(example);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      <span style={chip}>numCourses {example.numCourses}</span>
      <span style={chip}>pairs {JSON.stringify(example.prerequisites)}</span>
    </div>
    <CourseGraph numCourses={example.numCourses} edges={example.prerequisites} focus={focus} />
    <output aria-label="Answer for this example">{result ? 'Every course can be finished → true' : 'A loop blocks some course → false'}</output>
  </div>;
}

// Trace beat for the implementation scenes: the graph after this operation, drawn from the frame.
function StepState({ step }) {
  const last = step.added[step.added.length - 1];
  const focus = step.phase === 'build' && last ? [last.course, last.prereq] : null;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <CourseGraph numCourses={step.numCourses} edges={step.added.map(({ course, prereq }) => [course, prereq])}
      state={step.state} node={step.node} next={step.next} path={step.stack} focus={focus} />
    <small>{step.node !== null && step.node !== undefined ? `course ${step.node}` : 'no course selected'}{step.next !== null && step.next !== undefined ? ` → prerequisite ${step.next}` : ''}</small>
    <div aria-label="Recursion path" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
      {step.stack.length ? step.stack.map((course, i) => <span key={`${course}-${i}`} style={chip}>{course}</span>) : <em>empty path</em>}
    </div>
    {step.result !== null && step.result !== undefined && <output aria-label="Result">{`Answer: ${step.result ? 'true' : 'false'}`}</output>}
  </div>;
}

// The first trace frame that satisfies a test, for an authored example.
function frameWhere(example, test) {
  return buildTrace(example).frames.find(test);
}

// Draws one frame of an authored example's trace as a graph.
function FrameGraph({ example, frame }) {
  if (!frame) return null;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <CourseGraph numCourses={example.numCourses} edges={example.prerequisites} state={frame.state}
      node={frame.node} next={frame.next} path={frame.stack} />
    <small>{frame.message}</small>
  </div>;
}

// Every chain of prerequisites that starts at one course and stops at a course with no prerequisites.
function enumeratePaths(numCourses, prerequisites, start) {
  const needs = Array.from({ length: numCourses }, () => []);
  for (const [course, prereq] of prerequisites) needs[course].push(prereq);
  const paths = [];
  const walk = (course, trail) => {
    if (!needs[course].length) { paths.push(trail); return; }
    for (const prereq of needs[course]) {
      if (trail.includes(prereq)) { paths.push([...trail, prereq]); continue; }
      walk(prereq, [...trail, prereq]);
    }
  };
  walk(start, [start]);
  return paths;
}

// Removes free courses round by round, the way the peeling option does. Stops early when a loop blocks the rest.
function peelRounds(numCourses, prerequisites) {
  const removed = Array(numCourses).fill(false);
  const rounds = [];
  for (;;) {
    const free = [];
    for (let course = 0; course < numCourses; course++) {
      if (removed[course]) continue;
      if (prerequisites.every(([c, prereq]) => c !== course || removed[prereq])) free.push(course);
    }
    if (!free.length) break;
    free.forEach(course => { removed[course] = true; });
    rounds.push(free);
  }
  return { rounds, done: removed.every(Boolean) };
}

const DIAMOND = edgeExamples.diamond;

// Text-first scenes that still show a real trace or an authored example, drawn from data.
const TEXT_SCENE_VISUAL = {
  'visit-once': () => <FrameGraph example={DIAMOND} frame={frameWhere(DIAMOND, f => f.phase === 'visit' && f.state[f.node] === 2)} />,
  'in-progress-loop': () => <FrameGraph example={edgeExamples.longCycle} frame={frameWhere(edgeExamples.longCycle, f => f.phase === 'cycle')} />,
  'finish-after-prereqs': () => {
    const chain = edgeExamples.chain;
    return <FrameGraph example={chain} frame={frameWhere(chain, f => f.phase === 'finish' && f.node === chain.numCourses - 1)} />;
  },
  'brute-force-paths': () => {
    const paths = enumeratePaths(DIAMOND.numCourses, DIAMOND.prerequisites, DIAMOND.numCourses - 1);
    return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
      <CourseGraph numCourses={DIAMOND.numCourses} edges={DIAMOND.prerequisites} />
      <div aria-label="Chains from the last course" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        {paths.map((path, index) => <span key={index} style={chip}>{path.join(' → ')}</span>)}
      </div>
      <small>{`${paths.length} chains start at course ${DIAMOND.numCourses - 1}, and the last ones reuse course 0.`}</small>
    </div>;
  },
  'kahn-peel': () => {
    const { rounds, done } = peelRounds(DIAMOND.numCourses, DIAMOND.prerequisites);
    return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
      <CourseGraph numCourses={DIAMOND.numCourses} edges={DIAMOND.prerequisites} />
      <div aria-label="Removal rounds" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center' }}>
        {rounds.map((round, index) => <span key={index} style={chip}>{`round ${index + 1}: ${round.join(', ')}`}</span>)}
      </div>
      <output aria-label="Peeling result">{done ? 'Every course was removed → true' : 'Some courses never became free → false'}</output>
    </div>;
  },
  'dfs-three-states': () => {
    const frames = buildTrace(DIAMOND).frames;
    return <FrameGraph example={DIAMOND} frame={frames[Math.floor(frames.length / 2)]} />;
  },
  'chosen-strategy': (run) => {
    if (!run?.input || !run.frames?.length) return null;
    const last = run.frames[run.frames.length - 1];
    return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
      <FrameGraph example={run.input} frame={last} />
      <small>{`This trace has ${run.frames.length} steps for the current input.`}</small>
    </div>;
  },
};

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Input: numCourses and prerequisite pairs. Output: true or false.</p>
    {run?.input && <ExampleAnswer example={run.input} />}
  </>;
  if (id === 'expected-answer') return <>
    <p>For the current input, the answer is:</p>
    {run?.input && <CourseGraph numCourses={run.input.numCourses} edges={run.input.prerequisites} />}
    <output aria-label="Expected answer">{run?.result ? 'true' : 'false'}</output>
  </>;
  if (id === 'rule-prerequisites-first') return <>
    <p>{beat?.narration}</p>
    <ExampleAnswer example={edgeExamples.chain} focus={[1, 0]} />
  </>;
  if (id === 'edge-empty') return <>
    <p role="note">{beat?.narration}</p>
    <div aria-label="Rejected input" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
      <span style={chip}>numCourses 0</span>
      <span aria-hidden="true">→</span>
      <output>rejected: at least 1 course is needed</output>
    </div>
  </>;
  if (beat?.step) return <StepState step={beat.step} />;
  if (beat?.example) return <>
    <p>{beat.narration}</p>
    <ExampleAnswer example={beat.example} />
  </>;
  if (TEXT_SCENE_VISUAL[id]) return <>
    <p>{beat?.narration}</p>
    {TEXT_SCENE_VISUAL[id](run)}
  </>;
  return beat?.narration ? <p>{beat.narration}</p> : null;
}
