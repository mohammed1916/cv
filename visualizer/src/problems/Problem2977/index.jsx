import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import DistanceMatrixView from '../../components/shared/DistanceMatrixView'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Nodes', description: 'Collect each distinct rule string as a node.' },
    { id: 'set', label: 'Rules', description: 'Store the cheapest direct cost of each rule.' },
    { id: 'floyd', label: 'Shortest paths', description: 'Let each rule string act as a stepping stone.' },
    { id: 'dp', label: 'Pieces', description: 'Find the cheapest cost to convert each prefix.' },
    { id: 'done', label: 'Complete', description: 'Report the cost of the whole string.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with source, target, original, changed and cost',
  url: 'https://leetcode.com/problems/minimum-cost-to-convert-string-ii/',
  complexity: 'O(m^3 + n^2 * m) time for m distinct rule strings and length n. The visualization caps rules at 6 pairs.',
  question: "Find the minimum cost to convert one string into another when conversions can replace whole substrings.",
  approaches: [
    { name: "Floyd-Warshall on unique strings plus prefix DP", intuition: "Connect the distinct substrings with conversion costs, run Floyd-Warshall, then use a DP over prefixes of the strings.", time: "O(m^3 + n\u00b7L)", space: "O(m^2)" },
  ],
  examples: [
    { label: 'Two pieces', input: '{"source":"abab","target":"caca","original":["ab"],"changed":["ca"],"cost":[3]}' },
    { label: 'Chain', input: '{"source":"aba","target":"cbc","original":["a","b"],"changed":["b","c"],"cost":[2,5]}' },
    { label: "Single letter", input: '{"source":"a","target":"c","original":["a"],"changed":["c"],"cost":[4]}' },
    { label: "Equal costs swap", input: '{"source":"ab","target":"ba","original":["ab","ba"],"changed":["ba","ab"],"cost":[2,2]}' },
    { label: "No rules: impossible", input: '{"source":"a","target":"b","original":[],"changed":[],"cost":[]}' },
    { label: "Long run: 8 letters", input: '{"source":"acabbcca","target":"acbaacab","original":["a","bc","ca","b","cb","ab"],"changed":["c","ca","bc","c","ac","ba"],"cost":[3,16,20,10,7,20]}' },
  ],
}

const cell = value => (value === Infinity ? '∞' : value)

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    {step.matrix.length > 0 && <DistanceMatrixView label="Cheapest conversion between rule strings" matrix={step.matrix} />}
    <output aria-label="Rule strings">{`Nodes: ${step.names.join(', ') || '(none)'}`}</output>
    {step.dp.length > 0 && <IndexedSequence label="Cheapest cost to convert each prefix" length={step.dp.length}
      valueAt={index => cell(step.dp[index])} />}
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

export default function MinimumCostConvertII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Rule strings can be longer than one letter, so the letters alone do not form the graph. Each distinct rule string becomes a node.</p>
    <p>The prefix DP asks where a piece of source ends and becomes the matching piece of target, and it charges the shortest-path cost for that piece.</p>
  </>} />
}
