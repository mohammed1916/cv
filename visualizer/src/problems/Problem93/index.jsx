import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/restore-ip-addresses.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import RestoreIPAddressesScene from './RestoreIPAddressesScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '93',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Digits (a string of 0–9, up to 20 characters)',
  examples: authoredExamples.map(example => ({ label: example.label, input: example.s })),
  complexity: 'Each octet has at most three choices, so the search tries at most 3^4 = 81 splits. Time is O(1) for the fixed four octets (plus O(n) to join each result). Space is O(1) beyond the output.',
  question: 'Given a string of digits, list every way to insert dots so it becomes four valid IPv4 octets.',
  approaches: [
    { name: 'Backtracking over segment lengths', intuition: 'Choose one, two or three digits for each octet, skip segments with a leading zero or a value above 255, and record a result only when four octets use every digit.', time: 'O(1) for the fixed search space', space: 'O(1) beyond the output' },
  ],
}

function RestoreIPAddressesVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <RestoreIPAddressesScene run={run} step={step} />} />
}

export default withProblemStory(RestoreIPAddressesVisualizer, storyGuide);
