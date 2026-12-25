import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'init', label: 'Setup', description: "Start with zero counts." },
    { id: 'pair', label: 'Pair', description: "Check one house pair." },
    { id: 'done', label: 'Result', description: "Return the counts." },
  ],
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: "JSON object: {\"n\": 6, \"x\": 2, \"y\": 5} (2 to 30 houses for this view)",
  url: "https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/",
  complexity: "O(n^2) time and O(n) space. The visualization caps n at 30; LeetCode allows n up to 100.",
  question: "Count the pairs of houses at each distance in a street graph with one extra link between two houses.",
  approaches: [
    { name: "Pairwise distance count", intuition: "For each pair, take the shortest of the direct path and the two routes using the extra link, then count by distance.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: "n=6, x=2, y=5", input: "{\"n\": 6, \"x\": 2, \"y\": 5}" },
    { label: "n=4, x=1, y=4", input: "{\"n\": 4, \"x\": 1, \"y\": 4}" },
    { label: "Two houses", input: '{"n":2,"x":1,"y":2}' },
    { label: "Same house", input: '{"n":5,"x":3,"y":3}' },
    { label: "Ends of the row", input: '{"n":30,"x":1,"y":30}' },
    { label: "Long run: 30 houses", input: '{"n":30,"x":12,"y":20}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
      <IndexedSequence label={"Pair counts by distance"} length={step.seq.length} valueAt={i => step.seq[i]} active={step.index} />
      <dl className="algorithm-workspace__stats">
        {Object.entries(step.stats || {}).map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{typeof value === 'object' ? JSON.stringify(value) : String(value)}</dd></div>)}
      </dl>
      <p role="status">{step.message}</p>
      <p>Result: <output>{JSON.stringify(run.result)}</output></p>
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

export default function Problem3015() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />}
    definition={definition}
    renderVisual={renderStep} edgeCases={edgeCases}
    renderReasoning={({ step }) => <>
      <p>{"For a pair i < j the shortest route is either the line segment or the route through the extra street. Each unordered pair adds two ordered pairs."}</p>
      <p>{step.message}</p>
    </>}
  />
}
