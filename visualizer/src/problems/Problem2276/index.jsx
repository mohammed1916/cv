import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import SegtreeView from '../../components/shared/SegtreeView'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Empty', description: 'No integers covered.' },
    { id: 'add', label: 'Add interval', description: 'Mark the covered leaves; whole nodes take the range count.' },
    { id: 'count', label: 'Count', description: 'Read the root value.' },
    { id: 'done', label: 'Complete', description: 'Report every recorded count.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Operations as JSON [["add", l, r] or ["count"], ...] (integers 1 to 32)',
  url: 'https://leetcode.com/problems/count-integers-in-intervals/',
  complexity: 'O(log M) per operation with a lazy segment tree over M values; the visualization caps M at 32.',
  question: "Support adding integer intervals to a set and counting how many distinct integers the set covers.",
  approaches: [
    { name: "Lazy segment tree", intuition: "Cover the value range with a segment tree that marks whole ranges as filled and answers the covered count in logarithmic time.", time: "O(log M) per operation", space: "O(M)" },
  ],
  examples: [
    { label: 'Own: three ranges', input: '[["add",1,4],["count"],["add",3,9],["add",2,2],["count"]]' },
    { label: 'Count on empty set', input: '[["count"]]' },
    { label: 'Full span then one point', input: '[["add",1,32],["count"],["add",32,32],["count"]]' },
    { label: 'Repeated range', input: '[["add",4,4],["add",4,4],["count"]]' },
    { label: 'Long run: 12 operations', input: '[["add",9,9],["count"],["add",11,14],["add",24,32],["add",11,22],["count"],["count"],["count"],["add",18,24],["add",17,17],["count"],["add",19,19]]' },
  ],
}

const renderVisualStep = ({ step }) => <>
    <SegtreeView {...step.seg} />
    <output aria-label="Covered count">{`Covered integers: ${step.count ?? 0}`}</output>
    <p>{step.message}</p>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function CountIntegersInIntervals() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each node stores how many integers under it are covered. A fully covered node takes the length of its range without going deeper.</p>
    <p>The root holds the whole count, so a count query is a single read.</p>
  </>} />
}
