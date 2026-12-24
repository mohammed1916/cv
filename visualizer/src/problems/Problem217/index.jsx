import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import edgeCaseData from './edgeCaseData.json';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import authoredExamples from '../../config/examples/contains-duplicate.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import { template } from './templates';
import ContainsDuplicateScene from './ContainsDuplicateScene';
import OverviewVisual from './OverviewVisual';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '217',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'JSON array of integers',
  // The official problem requires at least one number, so the empty preset is not offered here.
  examples: authoredExamples.filter(example => example.nums.length > 0).map(example => ({ label: example.label, input: JSON.stringify(example.nums) })),
  complexity: 'Time is O(n) on average and space is O(n) for the set.',
  question: 'Given an integer array, return true if any value appears at least twice and false if every value is distinct.',
  intuition: 'We do this step and repeat it until a number is already in the set or the array ends.',
  approaches: [
    { name: 'Hash set', intuition: 'Remember every value seen; the first value already in the set proves a duplicate.', time: 'O(n)', space: 'O(n)' },
  ],
}

const renderVisualStep = ({ run, step }) => <ContainsDuplicateScene run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function ContainsDuplicateVisualizer() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} template={template}
    renderVisual={renderVisualStep} />
}
