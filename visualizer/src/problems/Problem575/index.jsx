import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/distribute-candies.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DistributeCandiesScene from './DistributeCandiesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '575',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Candy types (JSON array, even length)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.candies) })),
  complexity: 'Time is O(n) with a hash set. Space is O(d) for d distinct types.',
  question: 'Alice may eat half of the candies. Each candy has a type. Return the most distinct types she can eat.',
  approaches: [
    { name: 'Set of distinct types', intuition: 'Count the distinct types across the array, then cap the count at n/2. Alice can always pick one candy of each of the first n/2 types she needs.', time: 'O(n)', space: 'O(d)' },
  ],
}

function DistributeCandiesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DistributeCandiesScene run={run} step={step} />} />
}

export default withProblemStory(DistributeCandiesVisualizer, storyGuide);
