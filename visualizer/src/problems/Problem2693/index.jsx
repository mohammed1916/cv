import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import ContextBindingView from './ContextBindingView'
import { meta } from './meta'
import { buildTrace, parseInput, code, python, phases, FUNCTIONS } from './algorithm'

const definition = {
  number: meta.number,
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: `Object with fn (${Object.keys(FUNCTIONS).join(', ')}) and args, whose first entry is the context`,
  url: `https://leetcode.com/problems/${meta.slug}/`,
  complexity: 'O(1) work beyond the function itself. The input picks from sample functions rather than running typed code; the context is capped at 12 keys here.',
  question: "Write a function that calls a given function with a custom context object and the provided arguments.",
  approaches: [
    { name: "Use call with arguments", intuition: "Forward the context and the arguments to the function's call method.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Read a field', input: '{"fn":"discount","args":[{"price":80},0.25]}' },
    { label: 'Two parameters', input: '{"fn":"badge","args":[{"name":"Mira"},"<",">"]}' },
    { label: 'Change the object', input: '{"fn":"bump","args":[{"hits":3},4]}' },
    { label: 'Symbol stays hidden', input: '{"fn":"keyCount","args":[{"red":1,"blue":2}]}' },
    { label: 'Array as context', input: '{"fn":"lastItem","args":[[5,6,9]]}' },
    { label: 'Missing property', input: '{"fn":"readOwner","args":[{"city":"Oslo"}]}' },
    { label: 'Empty context only', input: '{"fn":"keyCount","args":[{}]}' },
    { label: 'Twelve context keys', input: '{"fn":"keyCount","args":[{"k0":0,"k1":1,"k2":2,"k3":3,"k4":4,"k5":5,"k6":6,"k7":7,"k8":8,"k9":9,"k10":10,"k11":11}]}' },
    { label: 'Long run: six arguments', input: '{"fn":"badge","args":[{"name":"Ivo"},"[","]","<",">",";"]}' },
  ],
}

const renderVisual = ({ run, step }) => <ContextBindingView run={run} step={step} />

// Edge cases: each case is drawn at its final frame, using the same visual as the trace.
const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function CallFunctionWithCustomContext() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>In JavaScript, this is decided by how a function is called, not where it was written. A call written as object[key](...) runs with this set to that object.</p>
    <p>So the function is placed on the context for a moment and called from there. A fresh Symbol is the key because it cannot equal any existing key, and Object.keys does not list it, so the function cannot notice it.</p>
    <p>The key is deleted afterwards, but changes the function made through this remain, because this was the real object. The Python tab shows the same idea using a bound method, where the object arrives as self.</p>
  </>} />
}
