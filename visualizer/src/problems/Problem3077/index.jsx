import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import { buildTrace, parseInput, code, python } from './algorithm'

const show = value => (value === -Infinity ? '-∞' : String(value))

const definition = {
  phases: [
    { id: 'start', label: 'Nothing chosen', description: 'Zero subarrays, strength zero.' },
    { id: 'element', label: 'Next element', description: 'Each count keeps or starts a subarray with this element.' },
    { id: 'done', label: 'Complete', description: 'Report the best strength using exactly k subarrays.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with nums (integers from -20 to 20) and k',
  url: 'https://leetcode.com/problems/maximum-strength-of-k-disjoint-subarrays/',
  complexity: 'O(n * k) time and O(k) space. The visualization caps input at 8 numbers.',
  question: "Find the maximum strength when selecting k disjoint subarrays with alternating weights.",
  approaches: [
    { name: "DP over open and closed states", intuition: "Track the best strength for each number of subarrays while a subarray is open or closed.", time: "O(n\u00b7k)", space: "O(k)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"nums":[4,-1,3,2],"k":2}' },
    { label: 'Example 2', input: '{"nums":[-3,5,-2,6],"k":3}' },
    { label: 'Single number', input: '{"nums":[7],"k":1}' },
    { label: 'Equal values', input: '{"nums":[2,2,2],"k":2}' },
    { label: 'Extreme values', input: '{"nums":[20,-20,20,-20,20,-20,20,-20],"k":4}' },
    { label: 'Long run: 8 numbers', input: '{"nums":[-13,3,13,10,-2,-2,-3,5],"k":3}' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <table aria-label="Best strengths by number of subarrays">
      <caption>Best strength for j subarrays, with the last element closed or inside the j-th subarray</caption>
      <thead><tr><th scope="col">j</th><th scope="col">closed</th><th scope="col">open</th></tr></thead>
      <tbody>{step.closed.map((value, j) => <tr key={j}><th scope="row">{j}</th><td>{show(value)}</td><td>{show(step.open[j])}</td></tr>)}</tbody>
    </table>
    <output aria-label="Step">{step.message}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function KDisjointStrength() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} template={template} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>The strength formula alternates signs across the chosen subarrays, and each weight shrinks by one, so the position of a subarray matters.</p>
    <p>Two states per count are enough: whether the current element is inside the latest subarray or not.</p>
  </>} />
}
