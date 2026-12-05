// Scenes for the guided story. Every picture is drawn from the trace run or from an authored input below.
import { buildTrace, parseInput, MAX_COURSES } from './algorithm';
import { edgeExamples } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const chip = { fontFamily: 'monospace', padding: '3px 8px', border: '1px solid var(--border)', borderRadius: 6, background: 'var(--surface2)', color: 'var(--text)' };

// Authored input for the repeated-pair scene: our own small graph, not from any statement.
const duplicateExample = { numCourses: 2, prerequisites: [[1, 0], [1, 0]] };

const PRIMARY = 'var(--primary)';

const orderText = result => (result.length ? `[${result.join(', ')}]` : '[]');
const pairsOf = edges => edges.map(([course, pre]) => `${pre} → ${course}`);

// Course graph: each arrow runs from a prerequisite to the course that needs it.
// fills and labels are keyed by course index; a filled course uses the primary colour.
function CourseGraph({ count, edges = [], fills = {}, labels = {}, caption }) {
  const radius = count > 1 ? 78 : 0;
  const points = Array.from({ length: count }, (_, id) => {
    const angle = (id / Math.max(count, 1)) * 2 * Math.PI - Math.PI / 2;
    return { x: 110 + radius * Math.cos(angle), y: 110 + radius * Math.sin(angle) };
  });
  const r = 14;
  return <figure style={{ margin: '8px 0', display: 'grid', justifyItems: 'center' }}>
    <svg role="img" aria-label={caption} viewBox="0 0 220 220" width={220} height={220} style={{ maxWidth: '100%', height: 'auto' }}>
      <defs>
        <marker id="course-arrow-210" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--border)" />
        </marker>
      </defs>
      {edges.map(([pre, course], index) => {
        const a = points[pre];
        const b = points[course];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;
        return <line key={`${pre}-${course}-${index}`} x1={a.x + ux * r} y1={a.y + uy * r} x2={b.x - ux * (r + 4)} y2={b.y - uy * (r + 4)}
          stroke="var(--border)" strokeWidth={2} markerEnd="url(#course-arrow-210)" />;
      })}
      {points.map((p, id) => <g key={id}>
        <circle cx={p.x} cy={p.y} r={r} fill={fills[id] ?? 'var(--surface)'} stroke="var(--border)" />
        <text x={p.x} y={p.y + 4} textAnchor="middle" fontFamily="monospace" fontSize={12} fontWeight={fills[id] ? 700 : 400}
          fill={fills[id] ? 'var(--on-primary, #fff)' : 'var(--text)'}>{id}</text>
        {labels[id] !== undefined && <text x={p.x} y={p.y + r + 11} textAnchor="middle" fontSize={10} fill="var(--text)">{labels[id]}</text>}
      </g>)}
    </svg>
    <figcaption>{caption}</figcaption>
  </figure>;
}

// A row of cells; hot cells are highlighted.
function Cells({ label, items }) {
  return <div aria-label={label} style={{ display: 'flex', gap: 4, flexWrap: 'wrap', justifyContent: 'center', margin: '8px 0' }}>
    {items.map((item, index) => <span key={index} style={{
      minWidth: 28, textAlign: 'center', fontFamily: 'monospace', padding: '4px 6px', borderRadius: 6,
      border: '1px solid var(--border)', fontWeight: item.hot ? 700 : 400,
      background: item.hot ? PRIMARY : 'var(--surface)', color: item.hot ? 'var(--on-primary, #fff)' : 'var(--text)',
    }}>{item.text}</span>)}
  </div>;
}

// A labelled list of chips, such as a queue or an order.
function Chips({ label, items, empty }) {
  return <div aria-label={label} style={{ display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'center', alignItems: 'center' }}>
    <small>{label}:</small>
    {items.length ? items.map((item, index) => <span key={index} style={chip}>{item}</span>) : <em>{empty}</em>}
  </div>;
}

// Horizontal bar for comparing two counts on the same scale.
function Bar({ label, value, max }) {
  const width = max > 0 ? Math.round((value / max) * 100) : 0;
  return <div style={{ display: 'grid', gridTemplateColumns: '150px 1fr 40px', gap: 8, alignItems: 'center', margin: '4px 0' }}>
    <span>{label}</span>
    <div style={{ background: 'var(--surface2)', border: '1px solid var(--border)', borderRadius: 4, height: 12 }}>
      <div style={{ width: `${width}%`, height: '100%', background: PRIMARY, borderRadius: 4 }} />
    </div>
    <output>{value}</output>
  </div>;
}

// Shows the queue left after each take, taken from the trace frames.
function TakeSteps({ frames }) {
  const pops = frames.filter(frame => frame.phase === 'pop');
  return <ol style={{ display: 'grid', gap: 4, paddingLeft: 0, listStyle: 'none', margin: 0 }}>
    {pops.map((frame, index) => <li key={index}>
      <Chips label={`queue after taking ${frame.node}`} items={frame.queue} empty="queue empty" />
    </li>)}
  </ol>;
}

// Trace beat for the implementation scenes: the graph and queue after this operation.
function FrameState({ step }) {
  const { queue = [], order = [], indegree = [], edges = [], node = null, nxt = null } = step;
  const fills = {};
  if (node !== null) fills[node] = PRIMARY;
  if (nxt !== null) fills[nxt] = PRIMARY;
  const labels = Object.fromEntries(indegree.map((value, course) => [course, `${value} left`]));
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <CourseGraph count={step.numCourses ?? indegree.length} edges={edges} fills={fills} labels={labels} caption="Graph after this operation" />
    <Chips label="Queue" items={queue} empty="queue empty" />
    <Chips label="Order so far" items={order} empty="none yet" />
  </div>;
}

// Authored example graph with its answer from the trace.
function ExampleGraph({ example, caption, fills, labels }) {
  const { result } = buildTrace(example);
  return <>
    <CourseGraph count={example.numCourses} edges={example.prerequisites} fills={fills} labels={labels} caption={caption} />
    <Chips label="Pairs" items={pairsOf(example.prerequisites)} empty="no prerequisite pairs" />
    <output aria-label="Answer for this example">{`Answer: ${orderText(result)}`}</output>
  </>;
}

// Repeated scan: each round checks every course for one with no unfinished prerequisites.
function scanRounds({ numCourses, prerequisites }) {
  const need = Array(numCourses).fill(0);
  const next = Array.from({ length: numCourses }, () => []);
  for (const [course, pre] of prerequisites) {
    need[course] += 1;
    next[pre].push(course);
  }
  const taken = [];
  const rounds = [];
  while (taken.length < numCourses) {
    const pick = need.findIndex((count, course) => count === 0 && !taken.includes(course));
    if (pick < 0) break;
    taken.push(pick);
    for (const course of next[pick]) need[course] -= 1;
    rounds.push({ pick, taken: [...taken] });
  }
  return rounds;
}

// Depth-first search: unseen, on the current path (grey), or done (black).
// The snapshot is taken at the first grey neighbour, so a cycle shows the grey course that closes it.
function dfsColours({ numCourses, prerequisites }) {
  const needs = Array.from({ length: numCourses }, () => []);
  for (const [course, pre] of prerequisites) needs[course].push(pre);
  const colour = Array(numCourses).fill('unseen');
  const finished = [];
  let cycleSnapshot = null;
  const visit = course => {
    colour[course] = 'grey';
    for (const pre of needs[course]) {
      if (colour[pre] === 'grey' && !cycleSnapshot) cycleSnapshot = [...colour];
      else if (colour[pre] === 'unseen') visit(pre);
    }
    colour[course] = 'black';
    finished.push(course);
  };
  for (let course = 0; course < numCourses; course++) if (colour[course] === 'unseen') visit(course);
  return { colour: cycleSnapshot ?? colour, finished, cycle: cycleSnapshot !== null };
}

const COLOUR_LABEL = { unseen: 'unseen', grey: 'on path', black: 'done' };

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  const narration = <p>{beat?.narration ?? scene.title}</p>;

  if (id === 'input-output') {
    const { numCourses, prerequisites } = run.input;
    return <>
      <p>Input: a number of courses and a list of [course, pre] pairs. Output: one valid order, or an empty list.</p>
      <CourseGraph count={numCourses} edges={prerequisites} caption="Input graph: arrows point from prerequisite to course" />
      <Chips label="Pairs" items={pairsOf(prerequisites)} empty="no prerequisite pairs" />
      <output aria-label="Output for this input">{`Output: ${orderText(run.result)}`}</output>
    </>;
  }

  if (id === 'expected-answer') {
    const positions = Object.fromEntries(run.result.map((course, index) => [course, `step ${index + 1}`]));
    const fills = Object.fromEntries(run.result.map(course => [course, PRIMARY]));
    return <>
      <p>For the current input, the answer is:</p>
      <CourseGraph count={run.input.numCourses} edges={run.input.prerequisites} fills={fills} labels={positions} caption="Answer order on the input graph" />
      <output aria-label="Expected answer">{orderText(run.result)}</output>
    </>;
  }

  if (id === 'prereq-rule') return <>
    {narration}
    <ExampleGraph example={edgeExamples.chain} fills={{ 0: PRIMARY, 1: PRIMARY }} labels={{ 0: 'before', 1: 'after' }}
      caption="Chain example: course 1 needs course 0 first" />
  </>;

  if (id === 'edge-single-course') return <>
    {narration}
    <ExampleGraph example={edgeExamples.single} caption="One course with no pairs" />
  </>;

  if (id === 'edge-no-prerequisites') return <>
    {narration}
    <ExampleGraph example={edgeExamples.isolated} caption="Three courses with no pairs" />
  </>;

  if (id === 'edge-linear-chain') {
    const trace = buildTrace(edgeExamples.chain);
    return <>
      {narration}
      <ExampleGraph example={edgeExamples.chain} caption="Linear chain: each course unlocks the next" />
      <TakeSteps frames={trace.frames} />
    </>;
  }

  if (id === 'edge-several-orders') {
    const trace = buildTrace(edgeExamples.branches);
    const wide = trace.frames.find(frame => frame.queue.length >= 2);
    const readyNow = new Set(wide?.queue ?? []);
    const fills = Object.fromEntries([...readyNow].map(course => [course, PRIMARY]));
    return <>
      {narration}
      <CourseGraph count={edgeExamples.branches.numCourses} edges={edgeExamples.branches.prerequisites} fills={fills}
        labels={{ 1: 'after 0', 2: 'after 0', 3: 'after 1, 2' }} caption="Branches example: 1 and 2 are ready together" />
      <Chips label="Queue at that moment" items={wide?.queue ?? []} empty="only one course is ready" />
      <output aria-label="Answer for this example">{`Answer: ${orderText(trace.result)}`}</output>
    </>;
  }

  if (id === 'edge-cycle') {
    const seed = buildTrace(edgeExamples.cycle).frames.find(frame => frame.phase === 'seed');
    const labels = Object.fromEntries(seed.indegree.map((value, course) => [course, `waits ${value}`]));
    return <>
      {narration}
      <CourseGraph count={edgeExamples.cycle.numCourses} edges={edgeExamples.cycle.prerequisites} labels={labels}
        caption="Cycle example: every course waits for another" />
      <Chips label="Queue" items={seed.queue} empty="queue empty from the start" />
      <output aria-label="Answer for this example">{`Answer: ${orderText(buildTrace(edgeExamples.cycle).result)}`}</output>
    </>;
  }

  if (id === 'edge-partial-cycle') {
    const trace = buildTrace(edgeExamples.partial);
    const last = trace.frames[trace.frames.length - 1];
    const fills = Object.fromEntries(last.order.map(course => [course, PRIMARY]));
    const labels = Object.fromEntries(last.indegree.map((value, course) => [course, last.order.includes(course) ? 'taken' : `waits ${value}`]));
    return <>
      {narration}
      <CourseGraph count={edgeExamples.partial.numCourses} edges={edgeExamples.partial.prerequisites} fills={fills} labels={labels}
        caption="Partial cycle: course 0 is taken, 1 and 2 wait" />
      <output aria-label="Answer for this example">{`Answer: ${orderText(trace.result)}`}</output>
    </>;
  }

  if (id === 'edge-duplicate-pair') {
    const trace = buildTrace(duplicateExample);
    const builds = trace.frames.filter(frame => frame.phase === 'build');
    return <>
      {narration}
      <CourseGraph count={duplicateExample.numCourses} edges={duplicateExample.prerequisites} labels={{ 0: 'first', 1: 'needs 0 twice' }}
        caption="Repeated pair: course 1 needs course 0 twice" />
      <ol style={{ display: 'grid', gap: 4, margin: 0 }}>
        {builds.map((frame, index) => <li key={index}>{frame.message}</li>)}
      </ol>
      <output aria-label="Answer for this example">{`Answer: ${orderText(trace.result)}`}</output>
    </>;
  }

  if (id === 'edge-course-limit') {
    let verdict;
    try {
      parseInput(`${MAX_COURSES + 1}, []`);
      verdict = 'accepted';
    } catch (error) {
      verdict = error.message;
    }
    const slots = Array.from({ length: MAX_COURSES }, (_, index) => ({ text: String(index), hot: false }));
    return <>
      {narration}
      <Cells label="Course slots up to the limit" items={slots} />
      <output aria-label="Verdict for one more course than the limit">{`${MAX_COURSES + 1} courses: ${verdict}`}</output>
    </>;
  }

  if (id === 'blocked-course' || id === 'zero-means-ready') {
    const seed = run.frames.find(frame => frame.phase === 'seed') ?? run.frames[0];
    const waiting = id === 'blocked-course';
    const fills = {};
    const labels = {};
    seed.indegree.forEach((value, course) => {
      if (value === 0) labels[course] = 'ready';
      else labels[course] = `${value} left`;
      if (waiting ? value > 0 : value === 0) fills[course] = PRIMARY;
    });
    return <>
      {narration}
      <CourseGraph count={seed.numCourses} edges={seed.edges} fills={fills} labels={labels}
        caption={waiting ? 'Highlighted courses are blocked' : 'Highlighted courses are ready'} />
    </>;
  }

  if (id === 'order-or-cycle') {
    const last = run.frames[run.frames.length - 1];
    const items = Array.from({ length: run.input.numCourses }, (_, course) => ({ text: String(course), hot: last.order.includes(course) }));
    return <>
      {narration}
      <Cells label="Courses taken" items={items} />
      <output aria-label="Taken count">{`${last.order.length} of ${run.input.numCourses} taken`}</output>
    </>;
  }

  if (id === 'repeated-scan') {
    const rounds = scanRounds(run.input);
    const n = run.input.numCourses;
    return <>
      {narration}
      {rounds.map((round, index) => <Cells key={index} label={`Round ${index + 1}`}
        items={Array.from({ length: n }, (_, course) => ({ text: String(course), hot: course === round.pick }))} />)}
      <output aria-label="Work in rounds">{`${rounds.length} round${rounds.length === 1 ? '' : 's'}, each checking ${n} courses`}</output>
    </>;
  }

  if (id === 'dfs-colouring') {
    const dfs = dfsColours(run.input);
    const fills = {};
    const labels = {};
    dfs.colour.forEach((colour, course) => {
      labels[course] = COLOUR_LABEL[colour];
      if (colour === 'black') fills[course] = PRIMARY;
    });
    return <>
      {narration}
      <CourseGraph count={run.input.numCourses} edges={run.input.prerequisites} fills={fills} labels={labels}
        caption="Depth-first colours for the current input" />
      <Chips label="Finish order" items={dfs.finished} empty="none" />
      <p>{dfs.cycle ? 'A grey course was reached again, so the input has a cycle.' : 'No grey course was reached again, so there is no cycle.'}</p>
    </>;
  }

  if (id === 'kahn-queue') return <>
    {narration}
    <CourseGraph count={run.input.numCourses} edges={run.input.prerequisites} caption="Kahn's queue on the current input" />
    <TakeSteps frames={run.frames} />
  </>;

  if (id === 'chosen-strategy') {
    const rounds = scanRounds(run.input);
    const scanWork = rounds.length * run.input.numCourses;
    const kahnWork = run.input.numCourses + run.input.prerequisites.length;
    const max = Math.max(scanWork, kahnWork);
    return <>
      {narration}
      <Bar label="Repeated scan checks" value={scanWork} max={max} />
      <Bar label="Kahn queue steps" value={kahnWork} max={max} />
      <p>Both counts are for the current input: courses checked by scanning, against courses plus pairs for Kahn's queue.</p>
    </>;
  }

  if (run?.frames && beat?.step) return <FrameState step={beat.step} />;
  return narration;
}
