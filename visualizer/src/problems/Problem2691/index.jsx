import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { parseInput, buildTrace, code, python, phases } from './algorithm'

const definition = {
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with obj and writes, a list of [path, value] assignments (e.g. {"obj":{"x":1},"writes":[[["x"],2]]})',
  url: 'https://leetcode.com/problems/immutability-helper/',
  complexity: 'O(path length) copies for each assignment. Every other branch is shared with the original, and the original is never changed.',
  question: "Given an object and update commands, return a new object with the changes applied without modifying the original.",
  approaches: [
    { name: "Copy along the path", intuition: "Copy each object on the path to the changed value, and share the other branches.", time: "O(path)", space: "O(path)" },
  ],
  examples: [
    { label: 'Nested set', input: '{"obj":{"a":{"b":1,"c":2},"d":3},"writes":[[["a","b"],9]]}' },
    { label: 'Two writes', input: '{"obj":{"x":5,"a":{"b":[1,2]}},"writes":[[["x"],6],[["a","b",1],9]]}' },
    { label: 'Single write at a key', input: '{"obj":{"n":1},"writes":[[["n"],2]]}' },
    { label: 'Same key written twice', input: '{"obj":{"a":1},"writes":[[["a"],2],[["a"],3]]}' },
    { label: 'Deep path, three levels', input: '{"obj":{"a":{"b":{"c":0}}},"writes":[[["a","b","c"],7]]}' },
    { label: 'Long run: four writes', input: '{"obj":{"a":{"b":[1,2,3]},"x":0,"y":{"z":5}},"writes":[[["x"],10],[["a","b",0],-1],[["y","z"],"done"],[["a","b",2],8]]}' },
  ],
}

const renderVisual = ({ run, step }) => <>
      <ul aria-label="Copied objects" style={{ listStyle: 'none', padding: 0 }}>
        {step.copies.length === 0 && <li>No copies yet.</li>}
        {step.copies.map((name, i) => <li key={i}>{`new copy: ${name}`}</li>)}
      </ul>
      <p>{`Original object: ${JSON.stringify(run.input.obj)}`}</p>
      <p>{`Current result: ${JSON.stringify(step.phase === 'start' ? run.input.obj : run.result)}`}</p>
    </>

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function ImmutabilityHelper() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases}
    definition={definition}
    renderVisual={renderVisual}
    renderReasoning={({ step }) => <p>{step.message} Only the objects on the path to each change are copied; the rest of the structure is shared.</p>}
  />
}
