// Guided-story scenes for Problem 105. Every picture is drawn from the frame the narration describes,
// so the highlighted pseudocode line, the slices and the partial tree always match the same step.
import ConstructBTScene from './ConstructBTScene';
import { code } from './algorithm';

// Narration for the non-trace scenes. Written for this site; it does not quote any statement.
export const SCENE_TEXT = {
  'input-output': 'The input is two arrays of the same length with distinct values: a preorder traversal and an inorder traversal of one binary tree. The output is the root of the tree that produces both traversals.',
  'expected-answer': 'The answer is a tree whose preorder and inorder traversals equal the given arrays. Preorder names the root of each subtree, and inorder shows which values fall on its left and right.',
  'req-split': 'In preorder, the first value of any slice is the root of that slice. Its position in the matching inorder slice splits the remaining values into a left group and a right group.',
  'edge-empty-child': 'An empty slice has no values, so there is no subtree to build. The recursion stops there and that child is None.',
  'impl-start': 'Start with the complete preorder and inorder arrays. Nothing has been placed yet.',
  'impl-visit': 'The first value of the current preorder slice is the root of this subtree. Take it from the front of the slice.',
  'impl-compare': 'Find the root in the current inorder slice. Values before it form the left subtree, and values after it form the right subtree.',
  'impl-create': 'Create the node and attach it to its parent. Linking it first gives each child slice a parent to attach to.',
  'impl-return': 'Both child slices of this subtree are built, so the recursion returns to the parent.',
  'impl-done': 'Every subtree is built and the tree matches both traversals.',
};

// Scene id for each decision in the trace. Other scene ids use the authored text above.
const PHASE_FOR_SCENE = {
  'impl-start': frame => frame.phase === 'start',
  'impl-visit': frame => frame.phase === 'visit',
  'impl-compare': frame => frame.phase === 'compare',
  'impl-create': frame => frame.phase === 'update',
  'impl-return': frame => frame.phase === 'return' && frame.activeLine === 9,
  'impl-done': frame => frame.phase === 'done',
  'edge-empty-child': frame => frame.phase === 'return' && frame.activeLine === 3,
};

// Returns one beat per matching frame. A beat carries the frame, so the picture and the text come from the same step.
export function getLearningSteps({ scene, run }) {
  if (!run?.frames?.length) return [];
  const test = PHASE_FOR_SCENE[scene.id];
  if (test) {
    return run.frames.filter(test).map(frame => ({
      title: scene.title,
      narration: `${SCENE_TEXT[scene.id]} ${frame.message}`,
      frame,
    }));
  }
  const text = SCENE_TEXT[scene.id];
  return text ? [{ title: scene.title, narration: text, frame: run.frames[0] }] : [];
}

// The pseudocode with the line of this step highlighted. Pseudocode line n is code[n - 1].
function CodeLines({ activeLine }) {
  return <ol aria-label="Pseudocode" style={{ margin: '8px 0', paddingLeft: 0, listStyle: 'none', fontFamily: 'monospace', fontSize: 12 }}>
    {code.map((line, index) => {
      const hot = index + 1 === activeLine;
      return <li key={index} style={{
        padding: '2px 6px', borderRadius: 4, whiteSpace: 'pre',
        background: hot ? 'var(--primary)' : 'transparent',
        color: hot ? 'var(--on-primary, #fff)' : 'var(--text)',
        fontWeight: hot ? 700 : 400,
      }}>{line}</li>;
    })}
  </ol>;
}

// The comparison behind the decision, when the frame has one (locating the root or testing an empty slice).
function Comparison({ compare }) {
  if (!compare) return null;
  return <div aria-label="Comparison" style={{ margin: '8px 0', fontSize: 12 }}>
    <span style={{ fontFamily: 'monospace' }}>{compare.left.label} {compare.left.value} {compare.op} {compare.right.label} {compare.right.value}</span>
    <div>{compare.verdict}</div>
  </div>;
}

export default function LearningScenes({ scene, run, beat }) {
  const frame = beat?.frame ?? run?.frames?.[0];
  const text = beat?.narration ?? SCENE_TEXT[scene.id] ?? scene.title;
  if (!frame) return <p>{text}</p>;
  // The shared tree scene reads root and mid from the step, which the frame keeps in its snapshot.
  const step = { ...frame, root: frame.snapshot.root, mid: frame.snapshot.mid };
  return <>
    <p>{text}</p>
    <CodeLines activeLine={frame.activeLine} />
    <ConstructBTScene run={run} step={step} />
    <Comparison compare={frame.compare} />
    {frame.why && <p style={{ fontSize: 12 }}>{frame.why}</p>}
  </>;
}
