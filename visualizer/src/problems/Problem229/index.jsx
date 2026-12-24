import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/majority-element-ii.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import MajorityElementIiScene from './MajorityElementIiScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '229',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Array of integers (JSON)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.input) })),
  complexity: 'Time is O(n): one voting pass plus a verification count for at most two candidates. Space is O(1) beyond the output.',
  question: 'Given an integer array, return every value that occurs more than a third of the time.',
  intuition: 'At most two values can each fill more than a third of the array. Keep two vote slots in one pass, then count the survivors to confirm them.',
  approaches: [
    { name: 'Boyer-Moore with two candidates', intuition: 'At most two values can exceed n/3 occurrences. Keep two candidate slots with vote counts, then count each surviving candidate to confirm it.', time: 'O(n)', space: 'O(1)' },
  ],
};

const renderVisual = ({ run, step }) => <MajorityElementIiScene run={run} step={step} />

// Edge cases whose example input builds a valid trace with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { assertWorkspaceRun(algorithm, buildTrace(parseInput(item.inputExample))); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => assertWorkspaceRun(algorithm, buildTrace(parseInput(text))),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

function MajorityElementIiVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default MajorityElementIiVisualizer;

