import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--403.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FrogJumpScene from './FrogJumpScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '403',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Stone positions (JSON array, strictly increasing, first 0)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.stones) })),
  complexity: 'Time is O(n^2) in the worst case: each stone can be paired with at most n distinct last-jump lengths, and each state tries three jumps. Space is O(n^2) for the seen states and the stack.',
  question: 'Decide whether a frog that starts on stone 0 can reach the last stone, where each jump is one unit longer, the same, or one unit shorter than the previous jump.',
  approaches: [
    { name: 'Stack search over (stone, last jump)', intuition: 'Explore each reachable pair once. From a pair, try the three jump lengths and push every new landing that is a stone.', time: 'O(n^2)', space: 'O(n^2)' },
  ],
}

function FrogJumpVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FrogJumpScene run={run} step={step} />} />
}

export default withProblemStory(FrogJumpVisualizer, storyGuide);
