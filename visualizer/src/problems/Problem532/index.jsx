import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/k-diff-pairs-in-array.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import edgeCaseData from './edgeCaseData.json';
import KDiffPairsInArrayScene from './KDiffPairsInArrayScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap });

const definition = {
  ...algorithm,
  number: '532',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Input (JSON object with nums and k)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify({ nums: example.nums, k: example.k }) })),
  complexity: 'Time is O(n) expected with a hash table: one pass to count and one pass over the distinct values. Space is O(n) for the frequency table.',
  question: 'Count the unique pairs of values whose absolute difference is exactly k. A pair is counted once no matter how many times its values repeat.',
  approaches: [
    { name: 'Frequency table and partner lookup', intuition: 'Count every value, then for each distinct value check whether value + k exists. When k is 0, a value must appear at least twice.', time: 'O(n)', space: 'O(n)' },
  ],
};

const renderVisual = ({ run, step }) => <KDiffPairsInArrayScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parser; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function KDiffPairsInArrayVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual}
    renderReasoning={({ step }) => <><p>{step.message}</p><p>{"Sort the values and count each distinct pair once, using a set or a hash map to check for the partner value."}</p></>} />
}
