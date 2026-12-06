// Guided-story scenes for Problem 86. Every picture is a real frame from the same run the walkthrough uses,
// drawn by PartitionListScene, so the chains shown are exactly the ones the code has built at that line.

import PartitionListScene from './PartitionListScene';

// Scene id -> the trace phases it shows. Each matching frame becomes one step.
const SCENE_PHASES = {
  'impl-start': ['init'],
  'impl-compare': ['scan'],
  'impl-append-less': ['append_less'],
  'impl-append-ge': ['append_ge'],
  'impl-join': ['join'],
  'impl-done': ['done'],
};

const SCENE_TEXT = {
  'input-output': 'The input is a singly linked list and a pivot x. The output is the same nodes, reordered so every value below x comes first and every value at least x follows. Each side keeps its original relative order.',
  'expected-answer': 'The answer keeps the nodes below x in their original order, then the nodes at least x in their original order. No value is created or lost.',
  'impl-start': 'Start with two empty dummy-headed chains. One collects values below x, the other collects values at least x. Dummy heads mean no special case is needed for the first node.',
  'impl-compare': 'Read the next unprocessed node and compare its value with x. That single comparison decides which chain the node joins.',
  'impl-append-less': 'The value is below x, so the node is linked after the tail of the less chain. The less tail then moves onto this node.',
  'impl-append-ge': 'The value is at least x, so the node is linked after the tail of the at-least-x chain. That tail then moves onto this node.',
  'impl-join': 'After every node is placed, the at-least-x chain ends with null so no stale link remains. Then the less tail is linked to the first at-least-x node.',
  'impl-done': 'The joined chain starts at the less dummy\'s next node. Returning that head gives the reordered list.',
};

const PHASE_NARRATION = {
  init: 'Start with two empty chains.',
  scan: 'Compare the current node with x.',
  append_less: 'Append the node to the less chain.',
  append_ge: 'Append the node to the at-least-x chain.',
  join: 'Join the two chains.',
  done: 'Return the joined chain.',
};

// Returns one step per matching frame for this scene. Narration comes from the frame's own reason, so text and picture agree.
export function getLearningSteps({ scene, run }) {
  if (!run) return [];
  const text = SCENE_TEXT[scene.id];
  const phases = SCENE_PHASES[scene.id];
  if (!phases) return text ? [{ title: scene.title, narration: text }] : [];
  const frames = run.frames.filter(frame => phases.includes(frame.phase));
  return frames.map(frame => ({
    title: scene.title,
    narration: `${text} ${frame.why ?? PHASE_NARRATION[frame.phase] ?? ''}`.trim(),
    frame,
  }));
}

export default function LearningScenes({ scene, run }) {
  const id = scene.id;

  if (!run) return null;

  if (SCENE_PHASES[id]) {
    const steps = getLearningSteps({ scene, run });
    if (!steps.length) return <p>This step does not run for the current input (the list is empty).</p>;
    return <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 12 }}>
      {steps.map((step, index) => <li key={index}>
        <p>{step.frame.message}</p>
        <PartitionListScene run={run} step={step.frame} />
      </li>)}
    </ol>;
  }

  const text = SCENE_TEXT[id] ?? scene.title;
  const finalFrame = run.frames[run.frames.length - 1];
  return <>
    <p>{text}</p>
    <PartitionListScene run={run} step={finalFrame} />
    <p>Result for the current input: <output>{run.result.length ? `[${run.result.join(', ')}]` : 'empty list'}</output></p>
  </>;
}
