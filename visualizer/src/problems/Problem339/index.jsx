import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/nested-list-weight-sum.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import NestedListWeightSumScene from './NestedListWeightSumScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '339',
  intuition: 'We walk the list and repeat for each element, going deeper into each nested list until every element has been visited.',
  parse: parseInput,
  build: list => assertWorkspaceRun(algorithm, buildTrace(list)),
  inputLabel: 'Nested list (JSON; at most 30 elements and depth 6 in this view)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.inputs) })),
  complexity: 'Time O(n) for n elements, since each is visited once. Space O(d) for the recursion, where d is the maximum nesting depth.',
  question: 'Given a list whose items are integers or further lists, return the sum of each integer multiplied by its nesting depth, where the outer list has depth 1.',
  approaches: [
    { name: 'Depth-first walk with depth', intuition: 'Carry the depth down the recursion. Each integer adds value times the current depth, and entering a list adds one to the depth.', time: 'O(n)', space: 'O(d)' },
  ],
}

function NestedListWeightSumVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <NestedListWeightSumScene run={run} step={step} />} />
}

export default withProblemStory(NestedListWeightSumVisualizer, storyGuide);
