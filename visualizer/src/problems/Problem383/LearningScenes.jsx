// Guided-learning scenes for Ransom Note. Each picture reuses the normal-view RansomNoteScene and is driven only by trace frames.
import RansomNoteScene from './RansomNoteScene';
import { buildTrace, parseInput } from './algorithm';

// Frame scenes: each one shows every trace frame of one kind, in order.
// The check and use scenes share the spend phase and are split by activeLine (4 = compare, 6 = spend a copy).
const FRAME_SCENES = {
  start: { phase: 'init', text: 'Begin with an empty count table, because the magazine has not been read yet.' },
  count: { phase: 'count', text: 'Read the magazine once and add one to the count of each letter it contains.' },
  check: { test: frame => frame.phase === 'spend' && frame.activeLine === 4, text: 'For each ransom-note letter, look up how many copies are still left in the table.' },
  use: { test: frame => frame.phase === 'spend' && frame.activeLine === 6, text: 'When a copy was available, spend it by subtracting one from that letter count.' },
  missing: { phase: 'missing', text: 'A letter with zero copies left means the note cannot be built, so the function returns false at once.' },
  complete: { phase: 'complete', text: 'When every note letter found a copy, the function returns true.' },
};

// Edge scenes use their own authored inputs, so they show the case even when the learner's input does not hit it.
const EDGE_SCENES = {
  'edge-empty-note': { input: '\nabc', text: 'An empty ransom note needs no letters, so the loop never runs and the answer is true. This checks that an empty note is a valid case, not an error.' },
  'edge-short-copies': { input: 'aab\nab', text: 'The note needs two a letters but the magazine has only one. The first a is spent, and the second finds zero copies, so the answer is false.' },
};

export function getLearningSteps({ scene, run }) {
  if (EDGE_SCENES[scene.id]) return [{ title: scene.title, narration: EDGE_SCENES[scene.id].text }];
  const spec = FRAME_SCENES[scene.id];
  if (!spec || !run) return [];
  const test = spec.test ?? (frame => frame.phase === spec.phase);
  return run.frames.filter(test).map(frame => ({ title: scene.title, narration: `${spec.text} ${frame.why}`, frame }));
}

function Comparison({ compare }) {
  return <p role="status">{compare.left.label}: {compare.left.value}, needed {compare.right.value}. {compare.verdict}</p>;
}

export default function LearningScenes({ scene, run }) {
  if (EDGE_SCENES[scene.id]) {
    const sample = buildTrace(parseInput(EDGE_SCENES[scene.id].input));
    return <>
      <p>{EDGE_SCENES[scene.id].text}</p>
      <RansomNoteScene step={sample.frames.at(-1)} />
    </>;
  }
  const spec = FRAME_SCENES[scene.id];
  if (!spec) return <p>{scene.title}</p>;
  if (!run) return null;
  const test = spec.test ?? (frame => frame.phase === spec.phase);
  const frames = run.frames.filter(test);
  if (!frames.length) return <p>This step does not run for the current input.</p>;
  return <>
    <p>{spec.text}</p>
    <ol>
      {frames.map((frame, index) => <li key={index}>
        <p>{frame.message}</p>
        <RansomNoteScene step={frame} />
        {frame.compare && <Comparison compare={frame.compare} />}
      </li>)}
    </ol>
  </>;
}
