import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/292.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NimGameScene from './NimGameScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '292',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Number of stones',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.input[0]) })),
  intuition: 'A pile that is a multiple of four is losing for the player to move: whatever 1 to 3 stones they take, the opponent can take the rest of that four.',
  complexity: 'Time is O(1): one remainder operation decides the game. Space is O(1).',
  question: 'Two players alternate removing 1 to 3 stones from one pile, and the player who takes the last stone wins. Decide whether the first player can force a win.',
  approaches: [
    { name: 'Multiples of four', intuition: 'A pile that is a multiple of four is losing for the player to move: whatever 1 to 3 stones they take, the opponent can take the rest of that four. Otherwise take the remainder first.', time: 'O(1)', space: 'O(1)' },
  ],
}

function NimGameVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NimGameScene run={run} step={step} />} />
}

export default withProblemStory(NimGameVisualizer, storyGuide);
