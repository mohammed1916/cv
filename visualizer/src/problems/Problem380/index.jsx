import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--380.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RandomizedSetScene from './RandomizedSetScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '380',
  parse: parseInput,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  inputLabel: 'Input JSON: {"operations": [...]}',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ operations: example.operations }) })),
  complexity: 'insert, delete and getRandom are O(1) average time. Space is O(n) for the array and the map.',
  intuition: 'We do this step and repeat it for each operation: a value is either already in the map, or appended, and delete moves the last element into the gap.',
  question: 'Design a set that supports insert, delete and getRandom, each returning in average constant time, where every stored value is equally likely to be returned.',
  approaches: [
    { name: 'Array plus value-to-index map', intuition: 'The array gives uniform random indexing. The map finds a value\'s slot. Delete swaps the target with the last element so the array never has gaps.', time: 'O(1) average per operation', space: 'O(n)' },
  ],
}

function RandomizedSetVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RandomizedSetScene run={run} step={step} />} />
}

export default withProblemStory(RandomizedSetVisualizer, storyGuide);
