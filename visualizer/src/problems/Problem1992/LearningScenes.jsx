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
function GridView({ land, groups, active }) {
  const inGroup = (r, c) => groups.some(([t, l, b, rr]) => r >= t && r <= b && c >= l && c <= rr);
  return <table aria-label="Farmland grid" style={{ borderCollapse: 'collapse' }}>
    <tbody>{land.map((row, r) => <tr key={r}>{row.map((v, c) => {
      const isActive = active && active[0] === r && active[1] === c;
      return <td key={c} style={{ ...cell, background: v === 1 ? (inGroup(r, c) ? 'var(--primary-glow)' : 'var(--surface2)') : 'transparent', border: `${isActive ? 2 : 1}px solid ${isActive ? 'var(--primary)' : 'var(--border)'}` }}>{v}</td>;
    })}</tr>)}</tbody>
  </table>;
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
    <GridView land={land} groups={groups} active={at} />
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
