import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import AbsSelectionView from './AbsSelectionView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import IndexedSequence from '../../components/shared/IndexedSequence'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '3667',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Integer array (e.g. [-4, -1, 0, 2, 10])',
  url: 'https://leetcode.com/problems/sort-array-by-absolute-value/',
  complexity: 'O(n²) time and O(n) space for this selection-style trace on n values. The visualization caps the array at 10 values with magnitudes up to 20; the official bounds are not verified here.',
  question: "Sort an array by absolute value, keeping the original order for ties.",
  approaches: [
    { name: "Selection-style sort", intuition: "Repeatedly pick the smallest absolute value remaining and place it next.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed signs', input: '[-4, -1, 0, 2, 10]' },
    { label: 'Equal magnitudes', input: '[5, -5, 5]' },
    { label: 'Single value', input: '[7]' },
    { label: 'Single value', input: '[0]' },
    { label: 'Equal magnitudes', input: '[5,-5,5,-5]' },
    { label: 'Extreme values', input: '[-20,20,-20,20,-20,20,-20,20,-20,20]' },
    { label: 'Long run: 10 values', input: '[12,-14,0,10,10,2,8,11,-17,-6]' },
  ],
}

const renderVisual = ({ run, step }) => <><IndexedSequence label="values" length={step.remaining.length} valueAt={i => run.input[step.remaining[i]]} roleAt={i => i === step.m ? 'm' : i === step.i ? 'i' : ''} /><AbsSelectionView run={run} step={step} /></>

const renderReasoning = ({ step }) => <p>{step.message}</p>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem3667Visualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderVisual} renderReasoning={renderReasoning} edgeCases={edgeCases} />
}
