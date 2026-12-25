import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Start with zero counts for every distance.' },
    { id: 'pair', label: 'Pair', description: 'Measure one pair of houses and count both orders.' },
    { id: 'done', label: 'Result', description: 'Every distance has its count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n, x and y (houses 1 to n, 2 to 12 in this trace)',
  url: 'https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/',
  complexity: 'O(n^2) time in this trace, using the three-way shortest distance for each pair. The contest limit needs an O(n) counting method.',
  question: "Count the pairs of houses at each distance in a long street graph with one extra link.",
  approaches: [
    { name: "Pairwise distance count", intuition: "For each pair take the shortest of the direct path and the two routes through the extra link, and add to that distance.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"n":7,"x":2,"y":6}' },
    { label: 'Example 2', input: '{"n":6,"x":1,"y":4}' },
    { label: "Two houses", input: '{"n":2,"x":1,"y":2}' },
    { label: "Street ends", input: '{"n":12,"x":1,"y":12}' },
    { label: "Same house", input: '{"n":8,"x":4,"y":4}' },
    { label: "Long run: 12 houses", input: '{"n":12,"x":5,"y":9}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="ans (distance k at index k minus one)" length={run.input.n} valueAt={i => step.ans[i]} active={step.dist ? step.dist - 1 : -1}
      roleAt={i => (step.dist && i === step.dist - 1 ? 'pair' : '')} />
    <output aria-label="Current pair">{step.i ? `houses ${step.i} and ${step.j} are ${step.dist} apart` : 'no pair yet'}</output>
  </>

// Only cases whose inputExample parses with this folder's parseInput become edge cases.
const usableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = usableCases.length ? {
  requirements: usableCases.filter(item => item.origin === 'requirements'),
  strategy: usableCases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags.filter(tag => usableCases.some(item => item.tag === tag)),
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStep({ run, step: run.frames.at(-1) }),
} : undefined

export default function HousesAtDistanceII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>The houses form a line, plus one extra cable between x and y. The shortest route between two houses is the smaller of walking along the line or using the cable in either direction.</p>
    <p>Each pair adds two ordered counts to the entry for its distance.</p>
  </>} />
}
