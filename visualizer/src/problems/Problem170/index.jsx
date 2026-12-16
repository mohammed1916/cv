import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/two-sum-iii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import TwoSumIIIScene from './TwoSumIIIScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '170',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON list of calls, e.g. [["add",4],["add",9],["find",13]]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'add is O(1). find scans the distinct stored numbers, so it is O(n) per call and O(n) space for the counter.',
  intuition: 'We do this step and repeat it until a partner is found or no stored number is left to try. Each stored number is tried once, and a repeated number pairs with itself only when two copies are stored.',
  question: 'Design a structure that accepts numbers one at a time and can answer whether any two stored numbers at different positions add up to a query value.',
  approaches: [
    { name: 'Counter and scan', intuition: 'Store each number with its copy count. For a query, test each distinct stored number for a partner, allowing a number to pair with itself only when it has two copies.', time: 'add O(1), find O(n)', space: 'O(n)' },
  ],
}

function TwoSumIIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <TwoSumIIIScene run={run} step={step} />} />
}

export default withProblemStory(TwoSumIIIVisualizer, storyGuide);
