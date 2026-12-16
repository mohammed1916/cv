import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/minimum-moves-to-equal-array-elements-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import Problem462Scene from './Problem462Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '462',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array of integers as JSON, e.g. [3,7,2]',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n log n) for the sort. Space is O(n) for the sorted copy. The step-by-step trace shows up to 24 values; the Python solution has no such limit.',
  question: 'Given an integer array, return the fewest unit moves that make every element equal, where one move changes one element by 1.',
  intuition: 'We sort, take the median, and repeat: measure each value\'s distance to the median and add it to the total, until every value is counted.',
  approaches: [
    { name: 'Sort and move to the median', intuition: 'Total distance is smallest at a median, so sort, take the middle value and add each distance to it.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function Problem462Visualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <Problem462Scene run={run} step={step} />} />
}

export default withProblemStory(Problem462Visualizer, storyGuide);
