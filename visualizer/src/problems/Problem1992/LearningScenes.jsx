// Scenes for the guided story. Each edge case has its own scene; implementation scenes draw from the trace beat.
import { edgeExamples, expectedGroups, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const SCENE_GRID = {
  'input-output': 'separated',
  'expected-answer': 'separated',
  'edge-no-farmland': 'allZero',
  'edge-whole-field': 'wholeField',
  'edge-single-cell': 'single',
  'edge-diagonal-touch': 'diagonal',
  'edge-separated-groups': 'separated',
  'edge-tall-strip': 'strips',
  'edge-wide-strip': 'strips',
  'edge-first-cell-corner': 'separated',
};

const cell = { width: 26, height: 26, textAlign: 'center', fontFamily: 'monospace', border: '1px solid var(--border)', color: 'var(--text)' };

// A grid with farmland cells shaded and each group's top-left and bottom-right corners outlined.
// walk: the cells the extend step has checked so far, drawn as a dashed ring around the group's top row and left column.
function GridView({ land, groups, active, walk = [] }) {
  const inGroup = (r, c) => groups.some(([t, l, b, rr]) => r >= t && r <= b && c >= l && c <= rr);
  const onWalk = (r, c) => walk.some(([wr, wc]) => wr === r && wc === c);
  return <table aria-label="Farmland grid" style={{ borderCollapse: 'collapse' }}>
    <tbody>{land.map((row, r) => <tr key={r}>{row.map((v, c) => {
      const isActive = active && active[0] === r && active[1] === c;
      const walked = onWalk(r, c) && !isActive;
      return <td key={c} style={{ ...cell, background: v === 1 ? (inGroup(r, c) ? 'var(--primary-glow)' : 'var(--surface2)') : 'transparent', border: `${isActive ? 2 : 1}px ${walked ? 'dashed' : 'solid'} ${isActive ? 'var(--primary)' : walked ? 'var(--primary)' : 'var(--border)'}` }}>{v}</td>;
    })}</tr>)}</tbody>
  </table>;
}

// Cells walked by the extend step: the top row from left to right, then the left column from top to bottom.
function walkCells(step) {
  if (!step.snapshot.group) return [];
  const [t, l, b, r] = step.snapshot.group;
  const cells = [];
  if (step.phase === 'corner') return [[t, l]];
  if (step.phase !== 'extend') return cells;
  for (let c = l; c <= r; c++) cells.push([t, c]);
  for (let row = t; row <= b; row++) cells.push([row, l]);
  return cells;
}

const fmt = ([t, l, b, r]) => `[${t}, ${l}, ${b}, ${r}]`;

function ExampleScene({ id }) {
  const name = SCENE_GRID[id];
  const land = edgeExamples[name];
  const groups = expectedGroups[name];
  return <div style={{ display: 'grid', gap: 10, justifyItems: 'center' }}>
    <GridView land={land} groups={groups} />
    <output aria-label="Answer for this example">{groups.length ? `Groups: ${groups.map(fmt).join(', ')}` : 'Groups: none (empty list)'}</output>
  </div>;
}

// Implementation beat: the state after this trace frame.
function StepState({ step }) {
  const { land, cell: at, groups, group } = step.snapshot;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <p><strong>{step.message}</strong></p>
    <GridView land={land} groups={groups} active={at} walk={walkCells(step)} />
    <small>{group ? `Group ${fmt(group)}` : `Groups recorded: ${groups.length}`}</small>
  </div>;
}

export default function LearningScenes({ scene, beat }) {
  if (beat?.step) return <StepState step={beat.step} />;
  if (SCENE_GRID[scene.id]) return <ExampleScene id={scene.id} />;
  if (scene.id === 'start' || scene.id === 'corner' || scene.id === 'extend' || scene.id === 'done') {
    return <p role="status">This step does not run on the example field.</p>;
  }
  return null;
}
