import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'No bits compared yet.' },
    { id: 'bit', label: 'Compare', description: 'Compare this bit of n and k.' },
    { id: 'impossible', label: 'Impossible', description: 'k needs a bit that n does not have, so no sequence of changes works.' },
    { id: 'done', label: 'Complete', description: 'Report the number of changes, or -1.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON {"n": integer, "k": integer}, values 0 to 255',
  url: 'https://leetcode.com/problems/number-of-bit-changes-to-make-two-integers-equal/',
  complexity: 'O(log max(n, k)) time and O(1) extra space.',
  question: "Find the fewest bit changes that turn one integer into another, where a change turns one set bit off.",
  approaches: [
    { name: "Compare bits from high to low", intuition: "Bits can only leave the first number, so a bit that the target has and the number lacks makes the goal unreachable, and otherwise each extra bit costs one.", time: "O(log max(n, k))", space: "O(1)" },
  ],
  examples: [
    { label: 'Ten and six', input: '{"n":10,"k":6}' },
    { label: 'Thirty-seven and twelve', input: '{"n":37,"k":12}' },
    { label: 'Nine and one', input: '{"n":9,"k":1}' },
    { label: 'Both zero', input: '{"n":0,"k":0}' },
    { label: 'Maximum values', input: '{"n":255,"k":255}' },
    { label: 'Zero choices', input: '{"n":255,"k":0}' },
    { label: 'Long run: 200 and 113', input: '{"n":200,"k":113}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { n, k } = run.input
    return <>
      <IndexedSequence label="Bits of n / bits of k (bit 0 first)" length={8} valueAt={i => `${(n >> i) & 1}/${(k >> i) & 1}`} active={step.bit}
        roleAt={i => (((n >> i) & 1) && !((k >> i) & 1) ? 'clear' : ((k >> i) & 1) && !((n >> i) & 1) ? 'impossible' : '')} />
      <output aria-label="Changes">{`Changes so far: ${step.changes}`}</output>
      <p>{step.message}</p>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function BitChanges() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A change turns one set bit of n off, so bits can only leave n. Any bit that k has and n lacks makes the target unreachable.</p>
    <p>Otherwise each bit that n has and k lacks needs exactly one change.</p>
  </>} />
}
