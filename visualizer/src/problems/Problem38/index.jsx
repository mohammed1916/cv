import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/count-and-say.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import CountAndSayScene from './CountAndSayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '38',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'n, a whole number from 1 to 30',
  examples: authoredExamples.map(example => ({ label: example.label, input: String(example.n) })),
  complexity: 'Time is O(L) per term, where L is the length of the previous term, so O(n × L) overall. Terms grow by roughly a constant factor each step. Space is O(L).',
  question: 'Starting from term 1 = "1", each term describes the previous one by reading runs of equal digits as a count followed by the digit. Return term n.',
  approaches: [
    { name: 'Simulate run-length reading', intuition: 'Scan the previous term, count each run of equal digits, and append count then digit. Repeat for n - 1 steps.', time: 'O(n × L)', space: 'O(L)' },
  ],
}

function CountAndSayVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <CountAndSayScene run={run} step={step} />} />
}

export default withProblemStory(CountAndSayVisualizer, storyGuide);
