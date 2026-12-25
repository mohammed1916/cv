import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Letters', description: 'Start with zero cost from each letter to itself.' },
    { id: 'edges', label: 'Rules', description: 'Load the direct conversion rules.' },
    { id: 'relax', label: 'Pivot', description: 'Route every pair through one letter when that is cheaper.' },
    { id: 'done', label: 'Total', description: 'Sum the cost of each position.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with source, target, original, changed and cost',
  url: 'https://leetcode.com/problems/minimum-cost-to-convert-string-i/',
  complexity: 'O(26^3) time for the letter graph, plus O(n) to sum positions. The visualization caps the strings at 8 letters.',
  question: "Find the minimum cost to convert one lowercase string into another using letter conversion rules.",
  approaches: [
    { name: "Floyd-Warshall on letters", intuition: "Compute the cheapest conversion between each pair of letters, then add the cheapest cost for each position.", time: "O(26^3 + n)", space: "O(26^2)" },
  ],
  examples: [
    { label: 'Single letter change, cost three', input: '{"source":"mnop","target":"mqop","original":["n","q","m"],"changed":["q","n","m"],"cost":[3,6,2]}' },
    { label: 'Small', input: '{"source":"aaaa","target":"bbbb","original":["a","c"],"changed":["c","b"],"cost":[1,2]}' },
    { label: "Single letter", input: '{"source":"a","target":"b","original":["a"],"changed":["b"],"cost":[3]}' },
    { label: "Equal costs on one letter", input: '{"source":"aa","target":"bb","original":["a","a"],"changed":["b","b"],"cost":[4,4]}' },
    { label: "No rules: impossible", input: '{"source":"abc","target":"abd","original":[],"changed":[],"cost":[]}' },
    { label: "Long run: 8 letters, 10 rules", input: '{"source":"aaecabee","target":"ececccda","original":["b","a","e","c","b","b","e","c","c","d"],"changed":["a","a","e","c","d","c","e","e","a","e"],"cost":[9,8,20,3,9,12,11,5,11,13]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    <DistanceMatrixView label="Cheapest conversion between letters in the input" matrix={step.matrix}
      activeCell={step.pivot >= 0 ? { row: step.pivot, col: step.pivot } : null} />
    <output aria-label="Letters shown">{`Letters shown: ${step.labels.join(' ')}`}</output>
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

export default function MinimumCostConvertI() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Conversions chain: a rule a to b followed by b to c converts a to c, so the cheapest cost between any two letters is a shortest path.</p>
    <p>Floyd-Warshall tries every letter as a stepping stone. With 26 letters that is small enough to finish the whole table before summing positions.</p>
  </>} />
}
