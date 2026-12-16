import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/find-all-numbers-disappeared-in-an-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DisappearedScene from './DisappearedScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '448',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Array (JSON array; values from 1 to n)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  intuition: 'We do this step and repeat it until every value has marked its position, then we read the unmarked positions.',
  complexity: 'Time is O(n). Space is O(1) beyond the output, because the marks are stored in the array itself.',
  question: 'Given an array of length n whose values are 1 to n, return every value in 1 to n that does not appear.',
  approaches: [
    { name: 'Mark by sign', intuition: 'Each value points to a position. Negate the entry there, then positions that stay positive reveal the values that never appeared.', time: 'O(n)', space: 'O(1) extra' },
    { name: 'Set membership', intuition: 'Store the values in a set and check each number from 1 to n. Easy to follow, but it uses O(n) extra space.', time: 'O(n)', space: 'O(n)' },
  ],
}

function DisappearedVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DisappearedScene run={run} step={step} />} />
}

export default withProblemStory(DisappearedVisualizer, storyGuide);
