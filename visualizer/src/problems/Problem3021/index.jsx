import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  phases: [
    { id: 'start', label: 'Fields', description: 'Look at the field counts in each direction.' },
    { id: 'count', label: 'Count pairs', description: 'Pair odd fields with even fields in the other direction.' },
    { id: 'done', label: 'Complete', description: 'Report the number of winning pairs.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with n and m, each from 1 to 100000, for example {"n":3,"m":2}',
  url: 'https://leetcode.com/problems/alice-and-bob-playing-flower-game/',
  complexity: 'O(1) time. The visualization shows the fields in the first direction.',
  question: "Count the pairs of positions on a circular grid where one is odd and the other is even on the boundary.",
  approaches: [
    { name: "Parity counting", intuition: "Count the odd and even positions on each side, then combine them in the two opposite parity pairings.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'n five, m two', input: '{"n":5,"m":2}' },
    { label: 'Seven and seven, equal inputs', input: '{"n":7,"m":7}' },
    { label: "Smallest n and m", input: '{"n":1,"m":1}' },
    { label: "Equal n and m", input: '{"n":2,"m":2}' },
    { label: "Largest n", input: '{"n":100000,"m":1}' },
    { label: "Long run: n 100000", input: '{"n":100000,"m":7}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Fields 1 to n" length={run.input.n} valueAt={index => index + 1} roleAt={index => ((index + 1) % 2 === 1 ? 'odd' : 'even')} active={-1} indexOffset={1} />
    <output aria-label="Parity counts">{`Odd and even in n: ${step.oddN ?? 0} and ${step.evenN ?? 0}. In m: ${step.oddM ?? 0} and ${step.evenM ?? 0}.`}</output>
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

export default function FlowerGame() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={renderStep} edgeCases={edgeCases} renderReasoning={() => <>
    <p>Alice wins when the total number of flowers is odd, so x and y must have different parity.</p>
    <p>Count the odd and even fields in each direction, then add the two ways of pairing odd with even.</p>
  </>} />
}
