import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/local--406.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import QueueReconstructionScene from './QueueReconstructionScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '406',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'People (JSON array of [height, k] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.people) })),
  complexity: 'Time is O(n^2) because each insertion into an array can shift up to n entries, plus O(n log n) for the sort. Space is O(n) for the queue.',
  question: 'Rebuild a queue of people from pairs [h, k], where h is a person\'s height and k is how many people in front of them are at least as tall.',
  approaches: [
    { name: 'Sort then insert by k', intuition: 'Place the tallest people first. A shorter person ignores everyone shorter than them, so inserting at index k lands them exactly after k taller-or-equal people.', time: 'O(n^2)', space: 'O(n)' },
  ],
}

function QueueReconstructionVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <QueueReconstructionScene run={run} step={step} />} />
}

export default withProblemStory(QueueReconstructionVisualizer, storyGuide);
