import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/294.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import FlipGameIIScene from './FlipGameIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '294',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'State of + and - characters',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.input[0] })),
  complexity: 'Time is exponential in the state length in the worst case; the memo stores each reachable state once, so it is at most the number of distinct reachable states. Space is O(reachable states × length) plus the recursion depth.',
  intuition: 'We do this step and repeat it until one flip leaves the opponent losing, or no flip is left.',
  question: 'Two players alternate turning two adjacent plus signs into minus signs; a player who cannot move loses. Decide whether the first player can force a win.',
  approaches: [
    { name: 'Game-tree search with a memo', intuition: 'A state is winning when some move leaves the opponent in a losing state. Store each answer by its string so repeated states are not searched again.', time: 'Exponential worst case, bounded by reachable states', space: 'O(reachable states × length)' },
  ],
}

function FlipGameIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <FlipGameIIScene run={run} step={step} />} />
}

export default withProblemStory(FlipGameIIVisualizer, storyGuide);
