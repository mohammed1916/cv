import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Read num and k, and handle the zero case.' },
    { id: 'try', label: 'Try count', description: 'Check whether this many numbers ending in k can add up to num.' },
    { id: 'done', label: 'Complete', description: 'Report the fewest count, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with num (0 to 3000) and k (0 to 9)',
  url: 'https://leetcode.com/problems/sum-of-numbers-with-units-digit-k/',
  complexity: 'O(1) time, since at most ten counts are tried. The visualization caps num at 3000.',
  question: "Find the smallest count of positive numbers that all end in digit k and add up to num.",
  approaches: [
    { name: "Try counts up to ten", intuition: "The units digit repeats every ten numbers, so try each count from one to ten and check the total's last digit.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Own: 1000 with k 3', input: '{"num":1000,"k":3}' },
    { label: 'Impossible', input: '{"num":37,"k":2}' },
    { label: 'Zero target', input: '{"num":0,"k":0}' },
    { label: 'Single number equals target', input: '{"num":5,"k":5}' },
    { label: 'Digit zero: multiples of ten', input: '{"num":20,"k":0}' },
    { label: 'Largest target and digit', input: '{"num":3000,"k":9}' },
    { label: 'Long run: 2,718 with k 7', input: '{"num":2718,"k":7}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="Units digit of count times k" length={10} valueAt={index => ((index + 1) * run.input.k) % 10} active={(step.count ?? 0) - 1} />
    <output aria-label="Count tried">{`Count tried: ${step.count ?? 0}. Answer so far: ${step.answer ?? -1}.`}</output>
  </>;

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
};

export default function SumUnitsDigitK() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each added number ends in k, so the total's units digit is count times k modulo 10. That pattern repeats after ten counts.</p>
    <p>The total must also be at least count times k, since every number is at least k.</p>
  </>} />
}
