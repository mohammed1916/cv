import withProblemStory from '../../components/shared/withProblemStory';
import StepModeWorkspace from '../../components/shared/StepModeWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/contains-duplicate.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ContainsDuplicateScene from './ContainsDuplicateScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '217',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of integers',
  // The official problem requires at least one number, so the empty preset is not offered here.
  examples: authoredExamples.filter(example => example.nums.length > 0).map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) on average and space is O(n) for the set.',
  question: 'Given an integer array, return true if any value appears at least twice and false if every value is distinct.',
  intuition: 'We do this step and repeat it until a number is already in the set or the array ends.',
  approaches: [
    { name: 'Hash set', intuition: 'Remember every value seen; the first value already in the set proves a duplicate.', time: 'O(n)', space: 'O(n)' },
  ],
}

function ContainsDuplicateVisualizer() {
  return <StepModeWorkspace definition={definition} renderVisual={({ run, step }) => <ContainsDuplicateScene run={run} step={step} />} />
}

export default withProblemStory(ContainsDuplicateVisualizer, storyGuide);
