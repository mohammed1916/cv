import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/local--219.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ContainsDuplicateIIIScene from './ContainsDuplicateIIIScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '220',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'nums, k and t, as [a, b, c] k=<number> t=<number>',
  examples: authoredExamples.map(example => ({
    label: example.label,
    input: `${JSON.stringify(example.nums)} k=${example.k} t=${example.t}`,
  })),
  complexity: 'This trace scans the window for each index: O(n × min(k, n)) time, O(min(n, k)) space. A bucket-based method reaches O(n) expected time (not traced here).',
  question: 'Given an integer array and k and t, decide whether two different indices are at most k apart and their values differ by at most t.',
  approaches: [
    { name: 'Window scan', intuition: 'Keep the last k indices. For each new value, compare it against the window and drop the index that is now too far away.', time: 'O(n × min(k, n))', space: 'O(min(n, k))' },
  ],
};

const renderVisual = ({ run, step }) => <ContainsDuplicateIIIScene run={run} step={step} />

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

function ContainsDuplicateIIIVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} renderVisual={renderVisual} />
}

export default ContainsDuplicateIIIVisualizer;

