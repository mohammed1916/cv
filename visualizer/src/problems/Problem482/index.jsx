import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/license-key-formatting.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import LicenseKeyScene from './LicenseKeyScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '482',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Key on line 1, group size k on line 2',
  examples: authoredExamples.map(example => ({ label: example.label, input: `${example.s}\n${example.k}` })),
  complexity: 'Time is O(n): one pass removes dashes and one pass forms groups. Space is O(n) for the cleaned characters and the groups.',
  question: 'Remove the dashes from a license key, uppercase every letter, and regroup the characters into blocks of k separated by dashes. The first block may be shorter than k.',
  approaches: [
    { name: 'Clean, then group from the right', intuition: 'Clean the key first. Then walk from the end, taking k characters at a time, so the shorter block lands on the left.', time: 'O(n)', space: 'O(n)' },
  ],
}

function LicenseKeyVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <LicenseKeyScene run={run} step={step} />} />
}

export default withProblemStory(LicenseKeyVisualizer, storyGuide);
