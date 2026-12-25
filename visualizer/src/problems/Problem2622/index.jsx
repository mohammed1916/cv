import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'
import CacheView from './CacheView'

const definition = {
  number: '2622',
  phases: [
    { id: 'op', label: 'Operation', description: 'Take the next operation in time order.' },
    { id: 'set', label: 'Set', description: 'Check liveness, then store with a new expiry.' },
    { id: 'get', label: 'Get', description: 'Return a live value or -1.' },
    { id: 'count', label: 'Count', description: 'Count live keys.' },
    { id: 'done', label: 'Result', description: 'All answers.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with ops: [time, "set", key, value, duration], [time, "get", key] or [time, "count"]',
  url: 'https://leetcode.com/problems/cache-with-time-limit/',
  complexity: 'O(1) per get and set, O(n) for a count over n stored keys.',
  question: "Build a cache whose entries expire after a time limit, supporting set, get, and a count of unexpired keys.",
  approaches: [
    { name: "Map with expiry timestamps", intuition: "Store each key with its expiry time; check the time on get and count only keys that are still live.", time: "O(1) per get and set", space: "O(n)" },
  ],
  examples: [
    { label: 'Overwrite', input: '{"ops":[[0,"set","a",1,100],[40,"set","a",5,100],[60,"get","a"],[100,"get","a"],[100,"count"]]}' },
    { label: 'Expiry', input: '{"ops":[[0,"set","k",1,10],[10,"get","k"],[10,"count"]]}' },
    { label: 'Single count', input: '{"ops":[[0,"count"]]}' },
    { label: 'Same-time writes and read', input: '{"ops":[[5,"set","x",1,10],[5,"set","x",2,10],[5,"get","x"]]}' },
    { label: 'Longest duration at the boundary', input: '{"ops":[[0,"set","a",9,1000],[999,"get","a"],[1000,"get","a"],[1000,"count"]]}' },
    { label: 'Long run: ten operations', input: '{"ops":[[0,"set","k1",3,20],[4,"set","k2",8,6],[9,"get","k1"],[12,"set","k1",5,30],[15,"count"],[20,"get","k2"],[25,"set","k3",1,4],[26,"count"],[33,"get","k1"],[40,"count"]]}' },
  ],
}

const renderVisual = ({ step }) => <CacheView view={step.view} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CacheWithTimeLimit() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p>Each key stores its value with an expiry time. A key is alive while the current time is before that expiry.</p>
      <p>Get and count both check liveness first, so expired entries never leak into an answer.</p>
    </>} />
}
