import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/duplicate-emails.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DuplicateEmailsScene from './DuplicateEmailsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '182',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Person rows (JSON array of { id, email })',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.person) })),
  complexity: 'Time is O(n log n) for n rows (counting in one pass, then sorting the distinct emails). Space is O(n) for the counts.',
  question: 'Report every email that appears more than once, listing each duplicated email only once.',
  approaches: [
    { name: 'Count with a map, keep counts above one', intuition: 'Count each email in one pass, then report those whose count is greater than one.', time: 'O(n log n)', space: 'O(n)' },
  ],
}

function DuplicateEmailsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DuplicateEmailsScene run={run} step={step} />} />
}

export default withProblemStory(DuplicateEmailsVisualizer, storyGuide);
