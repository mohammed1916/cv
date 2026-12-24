import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import { template } from './templates'
import OverviewVisual from './OverviewVisual'

const definition = {
  number: 3901,
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with no queries answered.' },
    { id: 'update', label: 'Update', description: 'Apply the query to the array.' },
    { id: 'element', label: 'Extend table', description: 'Combine this multiple of p with every gcd found so far.' },
    { id: 'check', label: 'Check', description: 'Look for gcd p with a subset smaller than the whole array.' },
    { id: 'done', label: 'Return', description: 'Report how many queries succeeded.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON: {"nums": [...], "p": p, "queries": [[index, value], ...]}',
  url: 'https://leetcode.com/problems/good-subsequence-queries/',
  complexity: 'Each query costs O(n times the number of distinct gcd values). The visualization caps n at 8.',
  question: "For each query prime p, decide whether some subset of the multiples of p has gcd exactly p using fewer than n elements.",
  approaches: [
    { name: "Smallest subset per gcd", intuition: "Track the fewest chosen multiples that reach each gcd value, then read the entry for p.", time: "O(n x distinct gcd values) per query", space: "O(distinct gcd values)" },
  ],
  examples: [
    { label: 'Four values, two updates', input: '{"nums":[12,5,30,8],"p":3,"queries":[[1,9],[3,40]]}' },
    { label: 'Eight equal values, big p', input: '{"nums":[2,2,2,2,2,2,2,2],"p":30,"queries":[[0,60]]}' },
    { label: 'Smallest pair', input: '{"nums":[1,1],"p":1,"queries":[[0,1]]}' },
    { label: 'Equal values', input: '{"nums":[6,6,6,6],"p":2,"queries":[[1,6]]}' },
    { label: 'Extreme values, p at limit', input: '{"nums":[60,1,60,1,60,1,60,1],"p":30,"queries":[[0,60],[7,1],[3,30]]}' },
    { label: 'Long run: 8 values, 10 queries', input: '{"nums":[7,12,5,39,46,59,37,32],"p":7,"queries":[[3,18],[7,52],[4,11],[5,2],[0,52],[4,46],[6,44],[2,48],[0,28],[3,26]]}' },
  ],
}

const renderTrace = ({ step }) => {
    const roles = {}
    if (step.index !== undefined) roles[step.index] = 'updated'
    return <>
      <IndexedSequence label="Current array" length={step.values.length} valueAt={j => step.values[j]} active={step.index ?? -1} roleAt={j => roles[j] ?? ''} />
      <output aria-label="Gcd table">{step.best.length ? `Smallest subset size per gcd: ${step.best.map(([g, s]) => `${g}:${s}`).join(', ')}` : 'No table yet.'}</output>
      <output aria-label="Count">{`Queries that succeed so far: ${step.count}. ${step.message}`}</output>
    </>
  }

// Edge cases: only cases whose inputExample parses with this folder's parseInput are shown.
const parses = item => {
  try { parseInput(item.inputExample); return true } catch { return false }
}
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements' && parses(item)),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy' && parses(item)),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (_item, run) => renderTrace({ run, step: run.frames.at(-1) }),
}

export default function GoodSubsequenceQueries() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} template={template} edgeCases={edgeCases} renderVisual={renderTrace} renderReasoning={() => <>
    <p>Only multiples of p can take part in a subset whose gcd is p, so other values are skipped.</p>
    <p>For each gcd value, keeping the smallest subset size is enough, because a smaller subset is always allowed when size is the only other condition.</p>
  </>} />
}
