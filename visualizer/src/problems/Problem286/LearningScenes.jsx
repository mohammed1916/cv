// Scenes for the guided story. Edge-case scenes use the authored grids; concept and implementation scenes draw from the run data.
import { edgeExamples } from './learningSteps';
import { buildTrace, parseInput } from './algorithm';
export { getLearningSteps } from './learningSteps';

const INF = 2147483647;
const DIRS = [[-1, 0], [1, 0], [0, -1], [0, 1]];
const label = value => (value === -1 ? 'W' : value === 0 ? 'G' : value === INF ? '∞' : String(value));
const cellStyle = value => ({
  width: 40, height: 36, textAlign: 'center', fontFamily: 'monospace', fontWeight: 700,
  border: '1px solid var(--border)', color: 'var(--text)',
  background: value === -1 ? 'var(--tint-charcoal-bg)' : value === 0 ? 'var(--tint-amber-deep-bg)' : 'var(--surface2)',
});
const FOCUS = { outline: '3px solid var(--primary)', outlineOffset: -3 };
const PATH = { background: 'var(--primary)', color: 'var(--on-primary, #fff)' };
const chipStyle = { fontFamily: 'monospace', padding: '2px 8px', border: '1px solid var(--border)', borderRadius: 4, color: 'var(--text)' };
const rowStyle = { display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' };

// Distance rings: rooms nearer a gate are drawn darker. Walls, gates and unreached rooms keep their normal colour.
function ringStyle(value) {
  if (value <= 0 || value === INF || value === -1) return {};
  return { background: `color-mix(in srgb, var(--primary) ${Math.max(10, 100 - value * 12)}%, var(--surface2))` };
}

// marks maps "row,col" to extra cell styles; rings shades cells by distance.
function GridView({ grid, caption, marks = {}, rings = false }) {
  return <figure style={{ margin: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
    {caption && <figcaption><small>{caption}</small></figcaption>}
    <table aria-label={caption ?? 'Grid'} style={{ borderCollapse: 'collapse' }}>
      <tbody>
        {grid.map((row, r) => <tr key={r}>
          {row.map((value, c) => <td key={c} style={{
            ...cellStyle(value), ...(rings ? ringStyle(value) : {}), ...(marks[`${r},${c}`] ?? {}),
          }}>{label(value)}</td>)}
        </tr>)}
      </tbody>
    </table>
  </figure>;
}

function QueueChips({ cells, title }) {
  return <div aria-label={title} style={{ ...rowStyle, gap: 6 }}>
    {cells.length === 0 ? <em>queue empty</em> : cells.map(([r, c], index) => <span key={`${r}-${c}-${index}`} style={chipStyle}>({r}, {c})</span>)}
  </div>;
}

// Trace beat: the grid and queue after this operation.
function StepState({ step }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <GridView grid={step.rooms} caption="Grid after this step" />
    <QueueChips cells={step.queue} title="Queue" />
  </div>;
}

const EXAMPLE_FOR_SCENE = {
  'edge-no-gate': 'noGate',
  'edge-walled-room': 'walled',
  'edge-two-gates': 'twoGates',
  'edge-detour': 'detour',
  'edge-single-column': 'column',
  'edge-no-empty': 'noEmpty',
};

function ExampleAnswer({ name }) {
  const grid = edgeExamples[name];
  const { result } = buildTrace(grid);
  return <div style={rowStyle}>
    <GridView grid={grid} caption="Input" />
    <GridView grid={result} caption="Output" />
  </div>;
}

// Helpers below only read the grid; none of them changes the solver's result.
const cellsOf = grid => grid.flatMap((row, r) => row.map((value, c) => [r, c, value]));
const gateCells = grid => cellsOf(grid).filter(([, , v]) => v === 0).map(([r, c]) => [r, c]);
const gateMarks = grid => Object.fromEntries(gateCells(grid).map(([r, c]) => [`${r},${c}`, FOCUS]));
const inBounds = (grid, r, c) => r >= 0 && c >= 0 && r < grid.length && c < grid[0].length;

// Breadth-first search from one room until it pops a gate. Returns the cells checked and the path back to the start.
function searchFrom(grid, start) {
  const key = ([r, c]) => `${r},${c}`;
  const parent = new Map([[key(start), null]]);
  const order = [start];
  let head = 0;
  let goal = null;
  while (head < order.length && goal === null) {
    const [r, c] = order[head];
    head += 1;
    if (grid[r][c] === 0) { goal = [r, c]; break; }
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inBounds(grid, nr, nc) || grid[nr][nc] === -1 || parent.has(`${nr},${nc}`)) continue;
      parent.set(`${nr},${nc}`, [r, c]);
      order.push([nr, nc]);
    }
  }
  const path = [];
  for (let node = goal; node; node = parent.get(key(node))) path.push(node);
  return { visited: head, goal, path };
}

// Number of open cells one search reaches when it starts from a single gate.
function floodFrom(grid, start) {
  const seen = new Set([`${start[0]},${start[1]}`]);
  const queue = [start];
  for (let head = 0; head < queue.length; head += 1) {
    const [r, c] = queue[head];
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inBounds(grid, nr, nc) || grid[nr][nc] === -1 || seen.has(`${nr},${nc}`)) continue;
      seen.add(`${nr},${nc}`);
      queue.push([nr, nc]);
    }
  }
  return queue.length;
}

// One sweep in row order: every open room takes one more than its cheapest open neighbour, updating in place.
function relaxOnce(grid) {
  const next = grid.map(row => [...row]);
  let changed = 0;
  for (let r = 0; r < grid.length; r += 1) {
    for (let c = 0; c < grid[0].length; c += 1) {
      if (grid[r][c] === -1 || grid[r][c] === 0) continue;
      let best = next[r][c];
      for (const [dr, dc] of DIRS) {
        const nr = r + dr;
        const nc = c + dc;
        if (!inBounds(grid, nr, nc)) continue;
        const value = next[nr][nc];
        if (value >= 0 && value !== INF && value + 1 < best) best = value + 1;
      }
      if (best !== next[r][c]) { next[r][c] = best; changed += 1; }
    }
  }
  return { grid: next, changed };
}

// Sweeps until a sweep changes nothing. The last entry is the sweep that changed nothing.
function relaxSweeps(grid) {
  const snapshots = [];
  let current = grid;
  const limit = grid.length * grid[0].length + 1;
  while (snapshots.length < limit) {
    const result = relaxOnce(current);
    snapshots.push(result);
    current = result.grid;
    if (result.changed === 0) break;
  }
  return snapshots;
}

// Multi-source search that starts from the given gate order; used to compare two orders.
function distancesFromGates(grid, gates) {
  const dist = grid.map(row => [...row]);
  const queue = [...gates];
  for (let head = 0; head < queue.length; head += 1) {
    const [r, c] = queue[head];
    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;
      if (!inBounds(grid, nr, nc) || dist[nr][nc] !== INF) continue;
      dist[nr][nc] = dist[r][c] + 1;
      queue.push([nr, nc]);
    }
  }
  return dist;
}

// Ring picture: all gates send ripples; the shading shows how far each room is from the nearest gate.
function RippleScene({ run }) {
  return <div style={rowStyle}>
    <GridView grid={run.input} caption={`Input: ${gateCells(run.input).length} gates`} marks={gateMarks(run.input)} />
    <GridView grid={run.result} caption="Rings: darker rooms are nearer a gate" marks={gateMarks(run.result)} rings />
  </div>;
}

// The pop order of the real trace: distances never fall, so each room's first visit is its final distance.
function QueueOrderScene({ run }) {
  const pops = run.frames.filter(frame => frame.phase === 'pop');
  if (pops.length === 0) return <p>No cell is taken from the queue in this run.</p>;
  const distanceOf = frame => frame.rooms[frame.active[0]][frame.active[1]];
  const distances = pops.map(distanceOf);
  const ordered = distances.every((value, index) => index === 0 || value >= distances[index - 1]);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <ol aria-label="Pop order" style={{ ...rowStyle, gap: 6, listStyle: 'none', padding: 0 }}>
      {pops.slice(0, 12).map((frame, index) => <li key={index} style={chipStyle}>
        ({frame.active[0]}, {frame.active[1]}) at {distanceOf(frame)}
      </li>)}
    </ol>
    <p>Distances in pop order: {distances.join(', ')}. {ordered ? 'They never decrease, so the first visit to each room is its final distance.' : 'They decrease somewhere, so the queue order is wrong.'}</p>
  </div>;
}

// All gates enter the one queue at the start, in row order.
function SharedStartScene({ run }) {
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridView grid={run.input} caption="Gates (outlined) start the one queue" marks={gateMarks(run.input)} />
    <QueueChips cells={run.frames[0].queue} title="Starting queue" />
  </div>;
}

// One search from the first empty room: the outlined room is the start and the filled cells are the path to its gate.
function PerRoomScene({ run }) {
  const start = cellsOf(run.input).find(([, , value]) => value === INF);
  if (!start) return <p>This run has no empty room to search from.</p>;
  const origin = [start[0], start[1]];
  const found = searchFrom(run.input, origin);
  const marks = {};
  found.path.forEach(([r, c]) => { marks[`${r},${c}`] = PATH; });
  marks[`${origin[0]},${origin[1]}`] = FOCUS;
  const rooms = cellsOf(run.input).filter(([, , value]) => value === INF).length;
  const outcome = found.goal
    ? `The search checks ${found.visited} cells before it reaches the gate at (${found.goal[0]}, ${found.goal[1]}).`
    : `No gate is reachable, so the search checks ${found.visited} cells and stops.`;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridView grid={run.input} caption={`One search from (${origin[0]}, ${origin[1]})`} marks={marks} />
    <p>{outcome} Repeating this for all {rooms} empty rooms repeats most of that work.</p>
  </div>;
}

// Sweeps of the real grid: the first sweep sets many rooms, and later sweeps keep revising them until nothing changes.
function RelaxScene({ run }) {
  const sweeps = relaxSweeps(run.input);
  const first = sweeps[0];
  const last = sweeps[sweeps.length - 1];
  return <div style={rowStyle}>
    <GridView grid={run.input} caption="Before the first sweep" />
    <GridView grid={first.grid} caption={`After sweep 1 (${first.changed} rooms changed)`} />
    <GridView grid={last.grid} caption={`Final: sweep ${sweeps.length} changed nothing`} />
  </div>;
}

// One search per gate: each gate's search reaches cells that the other gates' searches also reach.
function PerGateScene({ run }) {
  const gates = gateCells(run.input);
  if (gates.length === 0) return <p>This run has no gate, so no per-gate search starts.</p>;
  const counts = gates.map(gate => ({ gate, reached: floodFrom(run.input, gate) }));
  const total = counts.reduce((sum, item) => sum + item.reached, 0);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <GridView grid={run.input} caption="Gates (outlined)" marks={gateMarks(run.input)} />
    <ol aria-label="Cells reached per gate" style={{ ...rowStyle, gap: 6, listStyle: 'none', padding: 0 }}>
      {counts.map(({ gate, reached }) => <li key={`${gate[0]}-${gate[1]}`} style={chipStyle}>
        gate ({gate[0]}, {gate[1]}): {reached} cells
      </li>)}
    </ol>
    <p>Together these searches touch {total} cell visits, while the shared search touches each cell once.</p>
  </div>;
}

// The chosen strategy on the real run: every room is set once and queued once.
function ChosenScene({ run }) {
  const setCount = run.frames.filter(frame => frame.phase === 'set').length;
  const enqueueCount = run.frames.filter(frame => frame.phase === 'enqueue').length;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <div style={rowStyle}>
      <GridView grid={run.input} caption="Input" />
      <GridView grid={run.result} caption="One multi-source search" />
    </div>
    <p>{setCount} rooms were set and {enqueueCount} cells were queued, one time each.</p>
  </div>;
}

// Two gate orders on the same authored grid: the final grid is the same either way.
function GateOrderScene() {
  const grid = edgeExamples.twoGates;
  const gates = gateCells(grid);
  const reversed = [...gates].reverse();
  const same = JSON.stringify(distancesFromGates(grid, reversed)) === JSON.stringify(buildTrace(grid).result);
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <QueueChips cells={gates} title="Row-order gate queue" />
    <QueueChips cells={reversed} title="Reversed gate queue" />
    <GridView grid={buildTrace(grid).result} caption="Final grid for either order" />
    <p>Same final grid for both orders: {same ? 'yes' : 'no'}.</p>
  </div>;
}

// Two rejected inputs: a ragged row and a value outside -1, 0 or 2147483647. The message is the parser's own.
function MalformedScene() {
  const examples = [
    { name: 'Ragged row', grid: [[0, -1], [INF]] },
    { name: 'Unknown value', grid: [[0, 5]] },
  ];
  return <div style={rowStyle}>
    {examples.map(({ name, grid }) => {
      let message;
      try {
        parseInput(JSON.stringify(grid));
        message = 'Accepted.';
      } catch (error) {
        message = error.message;
      }
      return <figure key={name} style={{ margin: 0, display: 'grid', gap: 6, justifyItems: 'center' }}>
        <figcaption><small>{name}</small></figcaption>
        <div aria-label={name} style={{ display: 'grid', gap: 4 }}>
          {grid.map((row, r) => <div key={r} style={{ display: 'flex', gap: 4 }}>
            {row.map((value, c) => <span key={c} style={{ ...chipStyle, minWidth: 40, textAlign: 'center', background: value === INF || value === 0 || value === -1 ? 'var(--surface2)' : 'var(--tint-amber-deep-bg)' }}>{String(value)}</span>)}
          </div>)}
        </div>
        <output>{message}</output>
      </figure>;
    })}
  </div>;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (id === 'input-output') return <>
    <p>Each cell is a wall (W), a gate (G), or an empty room (∞). Rooms are filled with the distance to the nearest gate.</p>
    <GridView grid={run.input} caption="Input grid" />
  </>;
  if (id === 'expected-answer') return <>
    <p>The answer for this input is the filled grid below.</p>
    <GridView grid={run.result} caption="Expected grid" />
  </>;
  if (id === 'distance-rule') return <>
    <p>A move goes up, down, left or right. A room's distance is the number of moves to the nearest gate.</p>
    <ExampleAnswer name="twoGates" />
  </>;
  if (EXAMPLE_FOR_SCENE[id]) return <>
    <p>Example for this edge case.</p>
    <ExampleAnswer name={EXAMPLE_FOR_SCENE[id]} />
  </>;
  if (id === 'edge-gate-order') return <GateOrderScene />;
  if (id === 'edge-malformed') return <MalformedScene />;
  if (id === 'ripples') return <RippleScene run={run} />;
  if (id === 'queue-order') return <QueueOrderScene run={run} />;
  if (id === 'shared-start') return <SharedStartScene run={run} />;
  if (id === 'per-room-search') return <PerRoomScene run={run} />;
  if (id === 'repeat-relaxation') return <RelaxScene run={run} />;
  if (id === 'per-gate-search') return <PerGateScene run={run} />;
  if (id === 'chosen-strategy') return <ChosenScene run={run} />;
  if (beat?.step) return <StepState step={beat.step} />;
  return null;
}
