import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/jump-game.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import JumpGameScene from './JumpGameScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '55',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums (JSON array of jump lengths)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) for n indices: one pass that keeps a single farthest reach. Space is O(1).',
  question: 'Each value is the largest jump you may take forward from that index. Starting at index 0, decide whether you can reach the last index.',
  approaches: [
    { name: 'Greedy farthest reach', intuition: 'Track the farthest index reachable so far. If the scan reaches an index beyond it, that index and the end are unreachable.', time: 'O(n)', space: 'O(1)' },
  ],
}

function JumpGameVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <JumpGameScene run={run} step={step} />} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    {step.why && <p>{step.why}</p>}
  </>} />;
}

export default withProblemStory(JumpGameVisualizer, storyGuide);
