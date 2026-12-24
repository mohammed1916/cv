import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import GardenBeautyView from './GardenBeautyView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1788',
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with flowers (integer beauty values, with a repeated value)',
  url: 'https://leetcode.com/problems/maximize-the-beauty-of-the-garden/',
  complexity: 'O(n) time with one pass over the flowers and a map keyed by beauty value, plus O(n) for the prefix sums. The visualization caps the garden at 12 flowers.',
  question: "Remove flowers so that the remaining garden has the largest beauty, under the garden's validity rules.",
  approaches: [
    { name: "Prefix sums and best map", intuition: "Track the best prefix sum for each value and combine it with later values.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Keep positives', input: '{"flowers":[3,-5,3,4,3]}' },
    { label: 'Skip negatives', input: '{"flowers":[5,-9,5]}' },
  { label: 'Smallest valid pair', input: "{\"flowers\":[4,4]}" },
  { label: 'Three equal values', input: "{\"flowers\":[7,7,7]}" },
  { label: 'Extreme values with a repeat', input: "{\"flowers\":[20,-20,20,-20,0,1,2,3,4,5,6,7]}" },
  { label: 'Long run: 12 flowers', input: "{\"flowers\":[17,19,-5,-4,20,6,6,-4,8,20,-9,17]}" },
  ],
}

const renderVisualStep = ({ run, step }) => <GardenBeautyView run={run} step={step} />

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MaximizeGardenBeautyVisualizer() {
  return (
    <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
      definition={definition}
      renderVisual={renderVisualStep}
      renderReasoning={({ step }) => (
        <>
          <p>{step.message}</p>
          <p>The best total for a right endpoint is its own value, plus the best earlier left endpoint with the same value, plus every positive flower between them.</p>
        </>
      )}
    />
  )
}
