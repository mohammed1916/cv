import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Circle', description: 'Tiles start in their given colours.' },
    { id: 'count', label: 'Count groups', description: 'Count windows inside each run of differing neighbours.' },
    { id: 'update', label: 'Recolour', description: 'Change one tile colour.' },
    { id: 'done', label: 'Complete', description: 'Report the answers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"colors": [0/1 circle], "queries": [[1, size] or [2, index, color]]}',
  url: 'https://leetcode.com/problems/alternating-groups-iii/',
  complexity: 'O(n) per count query for this visualization, which rescans the circle. The official problem needs a segment tree for speed.',
  question: "Count the groups of alternating colours on a circle of tiles for a query that asks about a group size.",
  approaches: [
    { name: "Rescan the circle per query", intuition: "Count good neighbouring pairs around the circle and convert the runs into group counts.", time: "O(n) per query", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"colors":[0,1,0,1,0],"queries":[[1,3]]}' },
    { label: 'Updates', input: '{"colors":[0,1,0,0,1],"queries":[[1,3],[2,2,1],[1,4]]}' },
    { label: 'Smallest circle of three', input: '{"colors":[0,1,1],"queries":[[1,3]]}' },
    { label: 'Equal colours give zero groups', input: '{"colors":[0,0,0,0,0],"queries":[[1,3]]}' },
    { label: 'Largest size on ten tiles', input: '{"colors":[0,1,0,1,0,1,0,1,0,1],"queries":[[1,10],[1,3]]}' },
    { label: 'Long run: 8 queries on 10 tiles', input: '{"colors":[0,1,0,1,0,1,0,1,0,1],"queries":[[2,1,0],[1,7],[1,5],[1,3],[1,9],[1,7],[1,5],[1,3]]}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ step }) => <>
    <IndexedSequence label="Tile colours on the circle" length={step.colors.length} active={step.query && step.query[0] === 2 ? step.query[1] : -1}
      valueAt={i => step.colors[i]} roleAt={i => (step.query && step.query[0] === 2 && step.query[1] === i ? 'changed' : '')} />
    <output aria-label="Groups">{step.count === null ? 'No count yet' : `Groups: ${step.count} (good runs: ${step.runs.join(', ') || 'none'})`}</output>
    <p>{step.message}</p>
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

export default function AlternatingGroupsIII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Two tiles are a good pair when their colours differ. A group of size s is s tiles with s minus 1 good pairs in a row.</p>
    <p>A run of r good pairs holds r minus s plus 2 such groups, and a fully alternating circle counts every start.</p>
  </>} />
}
