import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import BitsetView from './BitsetView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2166',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'Bitset calls as JSON, e.g. {"size":4,"ops":[["fix",2],["flip"],["count"]]}',
  url: 'https://leetcode.com/problems/design-bitset/',
  complexity: 'Each call is O(1) time and the bit array uses O(size) space. The visualization caps size at 16 and the operation list at 24.',
  question: "Implement a bitset with set, unset, flip, and query operations for all bits, any bit, and the count of ones.",
  approaches: [
    { name: "Stored bits with a global flip flag", intuition: "Store each bit with a global flip flag so that flip is a single toggle; the logical bit is the stored bit XOR the flag.", time: "O(1) per op, O(n) for toString", space: "O(n)" },
  ],
  examples: [
    { label: 'Fix, flip, count', input: '{"size":4,"ops":[["fix",2],["flip"],["count"],["toString"]]}' },
    { label: 'Single bit', input: '{"size":1,"ops":[["all"],["fix",0],["all"],["flip"],["one"]]}' },
    { label: 'Unfix on empty', input: '{"size":3,"ops":[["unfix",1],["count"],["one"]]}' },
    { label: 'Single bit', input: '{"size":1,"ops":[["flip"],["count"]]}' },
    { label: 'Repeated fix keeps one bit', input: '{"size":3,"ops":[["fix",1],["fix",1],["count"]]}' },
    { label: 'Empty bitset', input: '{"size":4,"ops":[["count"],["toString"]]}' },
    { label: 'Largest size, all bits', input: '{"size":16,"ops":[["all"],["count"],["unfix",3],["one"],["toString"]]}' },
    { label: 'Long run: 24 operations', input: '{"size":16,"ops":[["count"],["count"],["count"],["all"],["count"],["flip"],["all"],["unfix",5],["all"],["count"],["fix",9],["count"],["fix",11],["toString"],["fix",1],["one"],["toString"],["fix",12],["toString"],["fix",2],["count"],["fix",11],["fix",9],["all"]]}' },
  ],
}

const renderVisual = ({ run, step }) => <BitsetView run={run} step={step} />

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem2166Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} A global flip flag stores bits relative to a base state, so whole-range operations update the count without rewriting every bit.</p>}
    />
  )
}
