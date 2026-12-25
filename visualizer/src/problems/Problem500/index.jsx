import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/keyboard-row.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import KeyboardRowScene from './KeyboardRowScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '500',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of words (English letters only)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.words) })),
  complexity: 'Time is O(total letters × 3) because each letter is tested against at most three rows. Space is O(1) beyond the output.',
  question: 'Given a list of words, keep those whose letters all sit on one row of a standard QWERTY keyboard. Letter case does not matter.',
  approaches: [
    { name: 'Row membership by letter', intuition: 'Store each keyboard row as a set. For each word, lowercase it and check whether some row contains every letter.', time: 'O(total letters)', space: 'O(1) extra' },
  ],
}

function KeyboardRowVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderReasoning={() => <p>{"Case does not change keyboard-row membership; every character of the word must belong to one row."}</p>} renderVisual={({ run, step }) => <KeyboardRowScene run={run} step={step} />} />
}

export default KeyboardRowVisualizer;
