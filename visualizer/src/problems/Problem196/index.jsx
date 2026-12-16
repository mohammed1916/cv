import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/delete-duplicate-emails.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import DeleteDuplicateEmailsScene from './DeleteDuplicateEmailsScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '196',
  parse: parseInput,
  build: rows => assertWorkspaceRun(algorithm, buildTrace(rows)),
  inputLabel: 'Person rows (JSON array of {id, email})',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.person) })),
  complexity: 'Time is O(n²) for this row-by-row emulation (each row is compared with every row). A SQL engine can do it with one self-join or grouped query. Extra space is O(n).',
  question: 'Given a Person table of id and email, delete every row whose email already appears on a row with a smaller id, keeping one row per email.',
  intuition: 'We check each row in turn and repeat this until every row has been checked. A row is deleted when a row with a smaller id shares its email.',
  approaches: [
    { name: 'Compare with smaller-id twins', intuition: 'For each row, look for a row with the same email and a smaller id; delete it if one exists.', time: 'O(n²) emulated', space: 'O(n)' },
  ],
};

function DeleteDuplicateEmailsVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <DeleteDuplicateEmailsScene run={run} step={step} />} />;
}

export default withProblemStory(DeleteDuplicateEmailsVisualizer, storyGuide);
