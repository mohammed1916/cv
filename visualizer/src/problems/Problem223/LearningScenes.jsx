// Scenes for the guided story. Every picture is drawn from the trace frames the walkthrough uses.
// The plane comes from RectangleAreaScene; the overlap steps add a one-axis interval view of the same frame.
import RectangleAreaScene from './RectangleAreaScene';
import { buildTrace, parseInput } from './algorithm';

export const SCENES = [
  { id: 'input-output', title: 'Input and rectangles' },
  { id: 'area-a', title: 'Area of A' },
  { id: 'area-b', title: 'Area of B' },
  { id: 'overlap-width', title: 'Overlap width' },
  { id: 'overlap-height', title: 'Overlap height' },
  { id: 'overlap-clamp', title: 'Clamp and overlap area' },
  { id: 'combine', title: 'Subtract the overlap once' },
  { id: 'edge-touching', title: 'Edge: touching edges' },
  { id: 'edge-disjoint', title: 'Edge: no overlap' },
];

const SCENE_PHASE = {
  'input-output': 'init',
  'area-a': 'area_a',
  'area-b': 'area_b',
  'overlap-width': 'overlap_w',
  'overlap-height': 'overlap_h',
  'overlap-clamp': 'overlap',
  combine: 'combine',
};

// Our own sample inputs for the edge scenes, in the order ax1 ay1 ax2 ay2 bx1 by1 bx2 by2.
const EDGE_INPUTS = {
  'edge-touching': { text: '0 0 4 5 4 0 8 5', note: 'The rectangles share the vertical line x = 4. Their overlap width is 0, so the product is 0 and nothing is subtracted.' },
  'edge-disjoint': { text: '0 0 2 2 5 5 7 7', note: 'The rectangles are apart on both axes. Both overlap extents are negative, so the clamp turns each into 0 and the areas simply add.' },
};

// Returns the beats for one scene. Each beat carries the frame it shows and the run that frame belongs to.
export function getLearningSteps({ scene, run }) {
  if (EDGE_INPUTS[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_INPUTS[scene.id].text));
    const phases = ['overlap_w', 'overlap', 'combine'];
    return phases.map((phase, index) => {
      const frame = sample.frames.find(f => f.phase === phase);
      const note = index === 0 ? `${EDGE_INPUTS[scene.id].note} ` : '';
      return { title: scene.title, narration: `${note}${frame.why}`, frame, source: sample };
    });
  }
  const phase = SCENE_PHASE[scene.id];
  if (!run || !phase) return [];
  const frame = run.frames.find(f => f.phase === phase);
  if (!frame) return [];
  return [{ title: scene.title, narration: frame.why, frame, source: run }];
}

// One axis: bar A and bar B, the shared stretch shaded, and the edge values that decide the width.
function Interval({ axis, a1, a2, b1, b2, leftValue, rightValue, width }) {
  const W = 260;
  const PAD = 16;
  const lo = Math.min(a1, b1);
  const hi = Math.max(a2, b2);
  const span = Math.max(hi - lo, 1);
  const x = v => PAD + ((v - lo) / span) * (W - PAD * 2);
  const shared = width > 0;
  return <figure aria-label={`${axis} extents`} style={{ margin: '8px 0' }}>
    <svg viewBox={`0 0 ${W} 80`} role="img" aria-label={`${axis} overlap`} style={{ width: '100%', maxWidth: W, height: 'auto' }}>
      <line x1={PAD} x2={W - PAD} y1={70} y2={70} stroke="var(--border)" />
      <rect x={x(a1)} y={14} width={Math.max(0, x(a2) - x(a1))} height={12} fill="rgba(37,99,235,.35)" stroke="#2563eb" />
      <rect x={x(b1)} y={34} width={Math.max(0, x(b2) - x(b1))} height={12} fill="rgba(234,88,12,.35)" stroke="#ea580c" />
      {shared && <rect x={x(Math.max(a1, b1))} y={10} width={x(Math.min(a2, b2)) - x(Math.max(a1, b1))} height={40} fill="rgba(124,58,237,.5)" />}
      <text x={x(a1)} y={11} fontSize="10" fill="var(--text)">A</text>
      <text x={x(b1)} y={58} fontSize="10" fill="var(--text)">B</text>
    </svg>
    <figcaption style={{ fontFamily: 'monospace', fontSize: 12 }}>
      right edge min {rightValue} − left edge max {leftValue} = {width}
      {shared ? ' (shaded stretch)' : ' (not positive, so the clamp makes it 0)'}
    </figcaption>
  </figure>;
}

export default function LearningScenes({ scene, run, beat }) {
  const step = beat ?? getLearningSteps({ scene, run })[0];
  if (!step) return <p>Run the input to see this step.</p>;
  const { frame, source, narration } = step;
  const r = frame.rects;
  const showOverlap = frame.phase === 'overlap' || frame.phase === 'combine' || frame.phase === 'done';

  return <>
    <p>{narration}</p>
    <RectangleAreaScene run={source} step={frame} />
    {frame.phase === 'overlap_w' && <Interval axis="Horizontal" a1={r.ax1} a2={r.ax2} b1={r.bx1} b2={r.bx2}
      leftValue={frame.compare.right.value} rightValue={frame.compare.left.value} width={frame.ow} />}
    {frame.phase === 'overlap_h' && <Interval axis="Vertical" a1={r.ay1} a2={r.ay2} b1={r.by1} b2={r.by2}
      leftValue={frame.compare.right.value} rightValue={frame.compare.left.value} width={frame.oh} />}
    {frame.phase === 'overlap' && <p style={{ fontFamily: 'monospace' }}>
      max({frame.ow}, 0) × max({frame.oh}, 0) = {frame.overlap}
    </p>}
    {frame.phase === 'area_a' && <p style={{ fontFamily: 'monospace' }}>({r.ax2} − {r.ax1}) × ({r.ay2} − {r.ay1}) = {frame.areaA}</p>}
    {frame.phase === 'area_b' && <p style={{ fontFamily: 'monospace' }}>({r.bx2} − {r.bx1}) × ({r.by2} − {r.by1}) = {frame.areaB}</p>}
    {frame.phase === 'combine' && <p style={{ fontFamily: 'monospace' }}>{frame.areaA} + {frame.areaB} − {frame.overlap} = {frame.result}</p>}
    {showOverlap && frame.overlap === 0 && <p><em>No shared interior, so nothing is subtracted.</em></p>}
  </>;
}
