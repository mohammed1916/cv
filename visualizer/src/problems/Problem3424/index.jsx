import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the two arrays.' },
    { id: 'direct', label: 'Direct', description: 'Adjust each position in place.' },
    { id: 'sort', label: 'Sort', description: 'Line up the values in order.' },
    { id: 'match', label: 'Pair', description: 'Pair equal ranks and total the gaps.' },
    { id: 'choose', label: 'Compare', description: 'Weigh one split against the direct route.' },
    { id: 'done', label: 'Result', description: 'The cheaper route is the answer.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with arr, brr and k',
  url: 'https://leetcode.com/problems/minimum-cost-to-make-arrays-identical/description/',
  complexity: 'O(n log n) for the sorting step. The visualization caps n at 8.',
  question: "Make two arrays identical by paying for each value change, with a fixed cost option for reordering.",
  approaches: [
    { name: "Sort and pair", intuition: "Sort both arrays and pair values in order, then pick the cheaper of direct changes or the fixed cost.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example', input: '{"arr":[4,-1,2],"brr":[0,3,-2],"k":1}' },
    { label: 'Already equal', input: '{"arr":[5,5],"brr":[5,5],"k":3}' },
    { label: 'Single pair', input: '{"arr":[3],"brr":[-3],"k":0}' },
    { label: 'Equal values tie', input: '{"arr":[2,2],"brr":[2,2],"k":5}' },
    { label: 'Extremes, large budget', input: '{"arr":[100,-100,100,-100,100,-100,100,-100],"brr":[-100,100,-100,100,-100,100,-100,100],"k":1000}' },
    { label: 'Long run: 8 pairs', input: '{"arr":[73,58,-44,-63,-70,83,61,85],"brr":[27,31,81,-41,-58,40,-8,29],"k":37}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <IndexedSequence label="arr" length={run.input.arr.length} valueAt={i => (step.a ?? run.input.arr)[i]} active={step.at} roleAt={() => ''} />
    <IndexedSequence label="brr" length={run.input.brr.length} valueAt={i => (step.b ?? run.input.brr)[i]} active={step.at} roleAt={() => ''} />
    <output aria-label="Cost so far">{`Split cost k = ${run.input.k} · ${step.message}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function MinimumCostIdenticalArrays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A single split-and-rearrange operation can realize any permutation of arr, because singletons may be reordered freely.</p>
    <p>Adjusting an element costs its distance to the target, and sorted pairing minimizes the total distance over all permutations, so one split plus sorted pairing is the best rearranged route.</p>
  </>} />
}
