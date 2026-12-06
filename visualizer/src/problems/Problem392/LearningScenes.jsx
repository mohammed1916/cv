// Scenes for the guided story. Every picture is drawn from the same run the walkthrough uses.
import SubsequenceScene from './SubsequenceScene';
import { buildTrace, parseInput } from './algorithm';

// Authored inputs for the edge scenes. They are our own examples, not statement examples.
const traceFor = (s, t) => buildTrace(parseInput(`${s}\n${t}`));

export const edgeExamples = [
  { sceneId: 'edge-empty-s', label: 'Empty s', s: '', t: 'xyz' },
  { sceneId: 'edge-order-matters', label: 'Right letters, wrong order', s: 'ba', t: 'ab' },
  { sceneId: 'edge-s-longer', label: 's longer than t', s: 'aa', t: 'a' },
];

// Frame-driven scenes: each shows the frames of one kind of decision from the run.
const FRAME_FILTERS = {
  'impl-start': frame => frame.phase === 'init',
  'impl-read': frame => frame.phase === 'loop',
  'impl-early-exit': frame => frame.phase === 'found',
  'impl-match': frame => frame.phase === 'match',
  'impl-skip': frame => frame.phase === 'skip',
  'impl-result': frame => frame.phase === 'done',
};

const MAX_SHOWN = 8;

export const SCENE_TEXT = {
  'input-output': 'The input is two strings, s and t, both made of lowercase letters. The output is true when s can be obtained from t by deleting some letters, keeping the rest in their original order. Otherwise the output is false.',
  'impl-start': 'Start with the pointer i at 0, the first letter of s. Nothing has matched yet, so the matched count is 0.',
  'impl-read': 'Read the letters of t from left to right, one at a time. Each letter is looked at once, and only the pointer in s decides whether it is used.',
  'impl-early-exit': 'Before reading each letter, check whether the pointer has reached the end of s. If it has, every letter of s was matched in order, so the answer is true and the rest of t is not needed.',
  'impl-match': 'When the letter of t equals the letter the pointer waits for, that letter is used. The pointer moves one step forward in s.',
  'impl-skip': 'When the letter of t is not the one the pointer waits for, the letter is skipped. The pointer stays where it is, because s still needs that same letter.',
  'impl-result': 'After the last letter of t, the answer is whether the pointer reached the end of s. Matched equal to the length of s means true; anything less means false.',
  'edge-empty-s': 'An empty s can be obtained from any t by deleting everything, so the pointer is already at the end. The check returns true before any letter is compared.',
  'edge-order-matters': 'In ba and ab both letters appear in t, but b comes after a in t. The pointer waits for b first and never finds it before a, so the answer is false.',
  'edge-s-longer': 'When s is longer than t, the pointer cannot reach the end of s, because there are not enough letters left in t to match all of them. The answer is false.',
  'intuition-one-pointer': 'One pointer into s is enough. It only moves forward, and each letter of t is looked at once, so the whole check takes a single pass over t.',
  'chosen-strategy': 'The two-pointer scan keeps one pointer into s and reads t once. It takes O(|t|) time and O(1) extra space, which is the method this visualizer runs.',
};

export const SCENE_TITLES = {
  'input-output': 'Input and output',
  'impl-start': 'Start the pointer',
  'impl-read': 'Read the next letter of t',
  'impl-early-exit': 'Stop early when s is finished',
  'impl-match': 'Match and advance',
  'impl-skip': 'Skip a letter',
  'impl-result': 'Return the result',
  'edge-empty-s': 'Edge: empty s',
  'edge-order-matters': 'Edge: order matters',
  'edge-s-longer': 'Edge: s longer than t',
  'intuition-one-pointer': 'Why one pointer is enough',
  'chosen-strategy': 'Chosen strategy',
};

export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const filter = FRAME_FILTERS[scene.id];
  if (filter) {
    const frames = run.frames.filter(filter);
    return frames.map(frame => ({ title: scene.title, narration: `${SCENE_TEXT[scene.id]} ${frame.message}`, frame }));
  }
  const text = SCENE_TEXT[scene.id];
  return text ? [{ title: scene.title, narration: text }] : [];
}

function FrameList({ run, filter, emptyText }) {
  const frames = run.frames.filter(filter);
  if (!frames.length) return <p>{emptyText}</p>;
  const shown = frames.slice(0, MAX_SHOWN);
  return <>
    <ol>{shown.map((frame, index) => <li key={index}>
      <p>{frame.message}</p>
      <SubsequenceScene run={run} step={frame} />
    </li>)}</ol>
    {frames.length > shown.length && <p>{frames.length - shown.length} more steps follow the same pattern.</p>}
  </>;
}

function FinalFrame({ run }) {
  const frame = run.frames.at(-1);
  return <>
    <p>{frame.message}</p>
    <SubsequenceScene run={run} step={frame} />
  </>;
}

function EdgeExample({ scene }) {
  const example = edgeExamples.find(item => item.sceneId === scene.id);
  if (!example) return null;
  const sample = traceFor(example.s, example.t);
  return <section aria-label="Edge example">
    <p><strong>{example.label}</strong>: s = &quot;{example.s}&quot;, t = &quot;{example.t}&quot;</p>
    <FinalFrame run={sample} />
    <p>Result for this example: <output>{String(sample.result)}</output></p>
  </section>;
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;

  if (FRAME_FILTERS[id]) return <>
    <p>{SCENE_TEXT[id]}</p>
    <FrameList run={run} filter={FRAME_FILTERS[id]} emptyText="This step does not run for the current input." />
  </>;

  if (id.startsWith('edge-')) return <>
    <p>{SCENE_TEXT[id]}</p>
    <EdgeExample scene={scene} />
  </>;

  if (id === 'input-output') return <>
    <p>{SCENE_TEXT[id]}</p>
    <p>Current input: s = &quot;{run.input.s}&quot;, t = &quot;{run.input.t}&quot;.</p>
    <p>Result: <output>{String(run.result)}</output></p>
  </>;

  if (id === 'intuition-one-pointer' || id === 'chosen-strategy') return <>
    <p>{SCENE_TEXT[id]}</p>
    <FinalFrame run={run} />
  </>;

  return <p>{SCENE_TEXT[id] ?? scene.title}</p>;
}
