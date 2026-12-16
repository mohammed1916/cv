import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/group-shifted-strings.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import GroupShiftedStringsScene from './GroupShiftedStringsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '249',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Words (JSON array of lowercase strings)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(total length) because each letter is read once to compute its signature. Space is O(total length) for the groups.',
  question: 'Group words so that two words share a group exactly when one can be turned into the other by shifting every letter by the same amount, wrapping z to a.',
  intuition: 'Two words are shifts of each other exactly when their consecutive letter gaps (mod 26) match, so the gaps can serve as the map key.',
  approaches: [
    { name: 'Signature hash map', intuition: 'Two words are shifts of each other exactly when their consecutive letter gaps (mod 26) are equal, so use those gaps as the map key.', time: 'O(total length)', space: 'O(total length)' },
  ],
}

function GroupShiftedStringsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <GroupShiftedStringsScene run={run} step={step} />} />
}

export default withProblemStory(GroupShiftedStringsVisualizer, storyGuide);
