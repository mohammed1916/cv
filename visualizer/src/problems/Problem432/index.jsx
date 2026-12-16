import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/all-o1-data-structure.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import AllOneScene from './Problem432Scene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '432',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Operations (JSON array of inc, dec, getMinKey, getMaxKey)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.operations) })),
  complexity: 'Every operation takes O(1) expected time: a hash lookup plus a constant number of linked-list relinks. Space is O(k) for k distinct keys, each bucket holding at least one key.',
  question: 'Design a structure that counts string keys with increments and decrements, and returns a key with the minimum or maximum count in constant time.',
  approaches: [
    { name: 'Count buckets in a doubly linked list', intuition: 'Keep buckets in ascending count order; a key moves only to its neighbouring bucket, and the ends of the list give the extremes.', time: 'O(1) per operation', space: 'O(k)' },
  ],
}

function AllOneVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <AllOneScene run={run} step={step} />} />
}

export default withProblemStory(AllOneVisualizer, storyGuide);
