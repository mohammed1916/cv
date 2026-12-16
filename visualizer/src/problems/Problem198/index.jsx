import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/house-robber.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RobberStreetScene from './RobberStreetScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '198',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'House values (JSON array)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) for n houses. Space is O(1): only two rolling states are kept.',
  question: 'Given the value of each house on a street, choose houses to rob so that no two adjacent houses are robbed and the total is maximised.',
  approaches: [
    { name: 'Rolling dynamic programming', intuition: 'For each house, the best total is the larger of robbing it (previous-previous best plus its value) or skipping it (previous best).', time: 'O(n)', space: 'O(1)' },
  ],
}

function HouseRobberVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RobberStreetScene run={run} step={step} />} />
}

export default withProblemStory(HouseRobberVisualizer, storyGuide);
