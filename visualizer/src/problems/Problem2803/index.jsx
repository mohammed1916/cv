import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing has been produced yet.' },
    { id: 'yield', label: 'Yield', description: 'next() resumes the generator and it yields the next product.' },
    { id: 'done', label: 'Finished', description: 'The generator has no more values.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": 4}',
  url: 'https://leetcode.com/problems/factorial-generator/',
  complexity: 'O(n) multiplications in total; each next() call does one multiplication. The visualization caps n at 10.',
  question: "Write a generator that produces factorials of the integers from 0 up to a given value, one per request.",
  approaches: [
    { name: "Running product generator", intuition: "Keep a running product and yield after each multiplication.", time: "O(n) total", space: "O(1)" },
    { name: "Precomputed list", intuition: "Compute every factorial first and yield from the list.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Four steps', input: '{"n":4}' },
    { label: 'Zero', input: '{"n":0}' },
    { label: 'One step', input: '{"n":1}' },
    { label: 'Largest n', input: '{"n":10}' },
    { label: 'Mid n', input: '{"n":7}' },
  ],
}

const renderVisual = ({ run, step }) => <>
    <IndexedSequence label="Values yielded so far" length={step.values.length} valueAt={i => step.values[i]} active={step.values.length - 1}
      roleAt={i => (i === step.values.length - 1 ? 'latest' : '')} />
    <output aria-label="Generator state">{`n = ${run.input.n}; next() yields ${step.ans === null ? 'nothing yet' : step.ans}`}</output>
    <p role="status" style={{ color: 'var(--text)' }}>{step.message}</p>
  </>

// Edge cases: only the cases whose input parses with this problem's parser are shown.
const parsesInput = text => { try { definition.parse(text); return true } catch { return false } }
const edgeCaseList = edgeCaseData.cases.filter(item => parsesInput(item.inputExample))
const edgeCases = {
  requirements: edgeCaseList.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseList.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => definition.build(definition.parse(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function FactorialGenerator() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={() => <>
    <p>A generator pauses at each yield and keeps its local variables. Each next() call resumes after the last yield, multiplies once, and yields the new product.</p>
    <p>For n = 0 the only value is 1, because the first yield runs before the loop.</p>
  </>} />
}
