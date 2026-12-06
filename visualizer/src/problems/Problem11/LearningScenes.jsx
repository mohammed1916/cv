// Scenes for the guided story. Each picture is drawn from the authored example or the run trace that its narration describes.
import { edgeExamples, getLearningSteps } from './learningSteps';
export { getLearningSteps } from './learningSteps';

const EDGE_SCENES = {
  'edge-two-walls': { example: 'twoWalls', caption: 'Two walls make one container.' },
  'edge-equal-walls': { example: 'equalWalls', caption: 'Equal walls: either pointer may move.' },
  'edge-zero-wall': { example: 'zeroWalls', caption: 'A zero wall gives a container of area zero.' },
  'edge-all-zero': { example: 'allZero', caption: 'All zero heights: every area is zero.' },
  'edge-shorter-wall': { example: 'tallEnds', caption: 'The wall of height 2 limits every container it joins.' },
  'edge-tall-middle': { example: 'tallMiddle', caption: 'A tall middle wall does not beat the outer pair.' },
  'edge-widest-ends': { example: 'tallEnds', caption: 'The widest pair at the ends can be the answer.' },
  'edge-repeated-height': { example: 'equalWalls', caption: 'Repeated heights produce ties at the pointers.' },
};

const COLUMN = 28; // horizontal room for one wall
const BASE = 100; // y of the floor, in pixels
const TALL = 80; // height in pixels of the tallest wall
const cell = { border: '1px solid var(--border)', padding: '2px 8px', textAlign: 'center', color: 'var(--text)', fontFamily: 'monospace' };
const row = { display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center', alignItems: 'flex-start' };

// Walls drawn as columns on a floor. With a pair, the water fills the container up to the shorter wall.
// Pure display: heights come from the authored example or the run trace.
function Bars({ heights, left = null, right = null, water = false, discarded = [], tags = {}, caption, label = 'Wall heights' }) {
  const top = Math.max(1, ...heights);
  const paired = left !== null && right !== null;
  const level = paired ? Math.min(heights[left], heights[right]) : 0;
  const y = value => BASE - (value / top) * TALL;
  return <figure style={{ margin: 0, display: 'grid', gap: 6, justifyItems: 'center', maxWidth: '100%' }}>
    <div style={{ overflowX: 'auto', maxWidth: '100%' }}>
      <div aria-label={label} style={{ position: 'relative', width: heights.length * COLUMN, height: BASE + 40 }}>
        {water && paired && right > left && <div aria-label="Water" style={{
          position: 'absolute', left: left * COLUMN + 3, width: (right - left) * COLUMN + 22,
          top: y(level), height: BASE - y(level), background: 'var(--primary)', opacity: 0.2,
        }} />}
        {heights.map((h, i) => {
          const end = i === left || i === right;
          const gone = discarded.includes(i);
          return <div key={i}>
            <div style={{
              position: 'absolute', left: i * COLUMN + 3, top: y(h), width: 22, height: Math.max(2, (h / top) * TALL),
              borderRadius: 3, background: end ? 'var(--primary)' : 'var(--text-dim)', opacity: gone ? 0.3 : 1,
            }} />
            <span style={{ position: 'absolute', left: i * COLUMN, top: y(h) - 18, width: COLUMN, textAlign: 'center', fontFamily: 'monospace', color: 'var(--text)' }}>{h}</span>
            <small style={{ position: 'absolute', left: i * COLUMN - 4, top: BASE + 6, width: COLUMN + 8, textAlign: 'center', color: 'var(--text-dim)' }}>
              {i}{i === left ? ' L' : ''}{i === right ? ' R' : ''}
            </small>
            {tags[i] && <small style={{ position: 'absolute', left: i * COLUMN - 6, top: BASE + 22, width: COLUMN + 12, textAlign: 'center', color: 'var(--text)' }}>{tags[i]}</small>}
          </div>;
        })}
      </div>
    </div>
    {caption && <figcaption>{caption}</figcaption>}
  </figure>;
}

// Implementation beat: the trace state after this operation, with the comparison it made.
function StepState({ step, heights }) {
  const { left, right, best, area, bestPair, compare } = step;
  return <div style={{ display: 'grid', gap: 8, justifyItems: 'center' }}>
    <Bars heights={heights} left={left} right={right} water label="Trace walls" />
    <p><strong>{step.message}</strong></p>
    {compare && <p aria-label="Comparison">{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</p>}
    <small>best {best}{area !== null && area !== undefined ? ` · area ${area}` : ''}{bestPair ? ` · best pair ${bestPair[0]} and ${bestPair[1]}` : ''}</small>
  </div>;
}

// Every pair of walls with its area, for a small input. Each cell is the width times the shorter wall.
function PairGrid({ heights }) {
  const shown = heights.slice(0, 8);
  const pairs = heights.length * (heights.length - 1) / 2;
  return <div style={{ display: 'grid', gap: 6, justifyItems: 'center' }}>
    <p>{heights.length} walls give {pairs} pairs, and each pair has its own area.</p>
    <table aria-label="Pair areas" style={{ borderCollapse: 'collapse' }}>
      <thead><tr><th style={cell}>i \ j</th>{shown.map((_, j) => <th key={j} style={cell}>{j}</th>)}</tr></thead>
      <tbody>{shown.map((_, i) => <tr key={i}>
        <th style={cell}>{i}</th>
        {shown.map((_, j) => <td key={j} style={cell}>{j > i ? (j - i) * Math.min(heights[i], heights[j]) : ''}</td>)}
      </tr>)}</tbody>
    </table>
    {heights.length > shown.length && <small>Only the first {shown.length} walls are shown in the grid.</small>}
  </div>;
}

// One row per pointer move: the two-pointer path, with the area and best value after each pair.
function PointerPath({ frames }) {
  const rows = frames.filter(frame => frame.phase === 'compute');
  if (!rows.length) return <p>No pair is checked for this input.</p>;
  return <div style={{ maxHeight: 240, overflowY: 'auto' }}>
    <table aria-label="Pointer path" style={{ borderCollapse: 'collapse' }}>
      <thead><tr>{['Step', 'Left', 'Right', 'Area', 'Best'].map(h => <th key={h} style={cell}>{h}</th>)}</tr></thead>
      <tbody>{rows.map((frame, index) => <tr key={index}>
        <td style={cell}>{index + 1}</td><td style={cell}>{frame.left}</td><td style={cell}>{frame.right}</td>
        <td style={cell}>{frame.area}</td><td style={cell}>{frame.best}</td>
      </tr>)}</tbody>
    </table>
  </div>;
}

// Index of the first pointer move in the run, or -1 when the input never moves a pointer.
function firstMove(run) {
  return run ? run.frames.findIndex(frame => frame.phase === 'move') : -1;
}

export default function LearningScenes({ scene, beat, run }) {
  const id = scene.id;
  if (beat?.step && run) return <StepState step={beat.step} heights={run.input} />;
  const edge = EDGE_SCENES[id];
  if (edge) {
    const walls = edgeExamples[edge.example];
    return <>
      <p>Example heights, authored for this lesson:</p>
      <Bars heights={walls} left={0} right={walls.length - 1} water caption={edge.caption} />
    </>;
  }
  if (id === 'problem-expected-answer' && run) return <>
    <Bars heights={run.input} left={run.bestPair[0]} right={run.bestPair[1]} water caption="The highlighted pair and its water form the best container." />
    <p>For the current heights, the answer is: <output aria-label="Expected answer">{run.result}</output></p>
  </>;
  if (id === 'problem-input-output' && run) return <Bars heights={run.input} caption="Each bar is one vertical line." />;
  if (id === 'requirement-water-rule') return <Bars heights={edgeExamples.tallEnds} left={0} right={3} water caption="Width 3, shorter wall 9: area 27." />;
  if (id === 'intuition-widest-start') {
    const walls = run?.input ?? edgeExamples.tallEnds;
    return <Bars heights={walls} left={0} right={walls.length - 1} water caption={`The start pair spans the full width of ${walls.length - 1}.`} />;
  }
  if (id === 'intuition-shorter-wall') {
    const m = firstMove(run);
    if (m < 1) return <p>This input never moves a pointer, so there is no wall to compare.</p>;
    const before = run.frames[m - 1];
    const after = run.frames[m];
    const shorter = after.moved === 'left' ? before.left : before.right;
    const limit = (a, b) => Math.min(run.input[a], run.input[b]);
    return <div style={row}>
      <Bars heights={run.input} left={before.left} right={before.right} water tags={{ [shorter]: 'shorter' }}
        caption={`Before: limit ${limit(before.left, before.right)}, width ${before.right - before.left}.`} />
      <Bars heights={run.input} left={after.left} right={after.right} water
        caption={`After moving the shorter wall: limit ${limit(after.left, after.right)}, width ${after.right - after.left}.`} />
    </div>;
  }
  if (id === 'intuition-shrink-inward') {
    if (!run) return null;
    const last = run.frames.at(-1);
    const moves = run.frames.filter(frame => frame.phase === 'move').length;
    const discarded = run.input.map((_, index) => index).filter(index => index < last.left || index > last.right);
    return <Bars heights={run.input} left={last.left} right={last.right} discarded={discarded}
      caption={`${moves} moves. Faded walls were passed by a pointer and are never used again.`} />;
  }
  if (id === 'alt-all-pairs') return <PairGrid heights={run?.input ?? edgeExamples.tallEnds} />;
  if (id === 'alt-move-both') {
    const m = firstMove(run);
    if (m < 1) return <p>This input never moves a pointer, so there is no choice to compare.</p>;
    const before = run.frames[m - 1];
    const leftWall = run.input[before.left];
    const rightWall = run.input[before.right];
    const tags = leftWall === rightWall
      ? { [before.left]: 'either', [before.right]: 'either' }
      : leftWall < rightWall ? { [before.left]: 'move', [before.right]: 'keep' } : { [before.left]: 'keep', [before.right]: 'move' };
    return <Bars heights={run.input} left={before.left} right={before.right} water tags={tags}
      caption="Move only the shorter wall. Moving both could drop a taller partner that a later pair still needs." />;
  }
  if (id === 'alt-two-pointers') return run ? <PointerPath frames={run.frames} /> : null;
  if (id === 'select-two-pointers') {
    const walls = run?.input ?? edgeExamples.tallEnds;
    return <Bars heights={walls} left={0} right={walls.length - 1} tags={{ 0: 'start', [walls.length - 1]: 'start' }}
      caption="Two pointers start at the ends and move inward in one pass." />;
  }
  return null;
}
