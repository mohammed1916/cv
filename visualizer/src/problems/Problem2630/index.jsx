import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import CacheTreeView from './CacheTreeView'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '2630',
  phases,
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with fn ("add", "merge" or "list"), calls, and optional objects. "@name" is the one shared object called name; every literal {} or [] is a new object.',
  url: 'https://leetcode.com/problems/memoize-ii/',
  complexity: 'Each call costs O(a) map lookups for a arguments, and the cache holds at most one node per argument passed overall. The visualization caps input at 14 calls of 4 arguments.',
  question: "Memoize a function with a cache that handles arguments by identity, so nested argument structures are stored in a tree of lookups.",
  approaches: [
    { name: "Tree of argument maps", intuition: "Walk a map per argument; the final node stores the result for that exact argument list.", time: "O(a) per call", space: "O(calls * a)" },
  ],
  examples: [
    { label: 'Order and length matter', input: '{"fn":"add","calls":[[3,4],[4,3],[3,4],[3],[3,4,0]]}' },
    { label: 'Shared vs new objects', input: '{"fn":"merge","objects":{"cart":{"apples":2}},"calls":[["@cart",{"pears":1}],["@cart",{"pears":1}],["@cart","@cart"],["@cart","@cart"]]}' },
    { label: 'No arguments, 1 vs "1"', input: '{"fn":"list","calls":[[],[],[1],["1"],[1]]}' },
    { label: 'Single call with no arguments', input: '{"fn":"list","calls":[[]]}' },
    { label: 'Equal numbers repeated', input: '{"fn":"add","calls":[[2,2],[2,2],[0]]}' },
    { label: 'Shared references and new objects', input: '{"fn":"merge","objects":{"a":{"x":1},"b":{"y":2}},"calls":[["@a","@b"],["@a",{"z":3}],["@b"]]}' },
    { label: 'Long run: fourteen calls', input: '{"fn":"add","calls":[[0,0,0,7],[1,-1,2,7],[2,-2,4,7],[3,-3,6,7],[4,-4,8,7],[5,-5,10,7],[6,-6,12,7],[7,-7,14,7],[8,-8,16,7],[9,-9,18,7],[10,-10,20,7],[11,-11,22,7],[12,-12,24,7],[13,-13,26,7]]}' },
  ],
}

const renderVisual = ({ run, step }) => <CacheTreeView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function MemoizeII() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>Turning arguments into a string breaks here: two separate objects would serialize alike and wrongly share an answer, and 1 and "1" could collide.</p>
    <p>A tree of maps avoids serializing at all. Each level reads one argument and each map compares keys the way === does, apart from NaN, which the task rules out. A path from the root therefore names one exact argument sequence.</p>
    <p>The value sits on the node where the path ends, not on the leaves only. That is why (3) and (3, 4) can both be cached, even though one path is a prefix of the other, and why a call with no arguments stores its value on the root.</p>
  </>} />
}
