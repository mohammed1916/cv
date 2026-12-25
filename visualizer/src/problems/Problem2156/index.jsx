import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual';
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '2156',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with s, power, modulo, k and hashValue',
  url: 'https://leetcode.com/problems/find-substring-with-given-hash-value/',
  complexity: 'O(n) time with a rolling hash; O(1) extra space.',
  question: "Find the first substring of a given length whose polynomial hash equals a target value.",
  approaches: [
    { name: "Rolling hash from the right", intuition: "Compute the hash of each window of length k by removing the last character and adding the new first one, using modular arithmetic.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Leftmost match', input: '{"s":"leetcode","power":7,"modulo":20,"k":2,"hashValue":0}' },
    { label: 'Longer window', input: '{"s":"abcdefgh","power":3,"modulo":50,"k":4,"hashValue":21}' },
    { label: 'Single letter', input: '{"s":"a","power":2,"modulo":5,"k":1,"hashValue":1}' },
    { label: 'Several matches, leftmost wins', input: '{"s":"aaaa","power":1,"modulo":3,"k":2,"hashValue":2}' },
    { label: 'Largest power and modulo', input: '{"s":"zzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzzz","power":100,"modulo":100000,"k":40,"hashValue":99999}' },
    { label: 'No window matches', input: '{"s":"abcdef","power":2,"modulo":7,"k":3,"hashValue":6}' },
    { label: 'Long run: 40 letters', input: '{"s":"iaehwnjpilxpkxiecysmkcudtofgmsmaloctnwyj","power":31,"modulo":99991,"k":10,"hashValue":18548}' },
  ],
}

const renderVisual = ({ run, step }) => (
        <>
          <IndexedSequence label={`String s (window l to r, hash ${step.h}, target ${step.target})`} length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.l} roleAt={i => (i === step.l ? 'l' : i === step.r ? 'r' : i > step.l && i < step.r ? 'in window' : '')} />
        </>
      )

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

export default function Problem2156Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <p>{step.message} The window hash is rolled one letter at a time, removing the outgoing letter contribution before comparing it with the target.</p>}
    />
  )
}
