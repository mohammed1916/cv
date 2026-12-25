import OverviewVisual from './OverviewVisual';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/subsets.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import SubsetsScene from './SubsetsScene';
import edgeCaseData from './edgeCaseData.json';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '78',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Values (JSON array of distinct integers)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n * 2^n) because there are 2^n subsets and each is copied in O(n). Space is O(n) for the recursion path, plus the output.',
  question: 'Given an array of distinct integers, return every possible subset. The answer may list the subsets in any order.',
  approaches: [
    { name: 'Include or skip, recursively', intuition: 'At each index, branch into a subset that includes the value and one that skips it. Each leaf is one subset.', time: 'O(n * 2^n)', space: 'O(n)' },
    { name: 'Bitmask enumeration', intuition: 'Each number from 0 to 2^n - 1 selects a subset through its set bits. Same output, no recursion.', time: 'O(n * 2^n)', space: 'O(n)' },
  ],
}

const renderVisual = ({ run, step }) => <SubsetsScene run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function SubsetsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message} {definition.approaches[0].intuition}</p>} />
}

