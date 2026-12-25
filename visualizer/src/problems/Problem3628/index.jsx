import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'scan', label: 'Scan', description: 'Count the LCT subsequences already present.' },
    { id: 'gain', label: 'Gain', description: 'Compare the gain from inserting L, T, or C.' },
    { id: 'done', label: 'Complete', description: 'Report the base count plus the best gain.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON string of uppercase letters',
  url: 'https://leetcode.com/problems/maximum-number-of-subsequences-after-one-inserting/',
  complexity: 'O(n) time and O(1) extra space. The visualization caps input at 30 letters.',
  question: "Find the largest number of LCT subsequences after inserting one letter into a string.",
  approaches: [
    { name: "Scan with gain tracking", intuition: "Scan once, tracking the counts that an inserted letter would add.", time: "O(n)", space: "O(1)" },
  ],
  examples: [
    { label: 'Six distinct letters', input: '"QWERTY"' },
    { label: 'Two repeated letters', input: '"ZZYX"' },
    { label: 'Single letter', input: '"A"' },
    { label: 'Repeated letter', input: '"AAAA"' },
    { label: 'Longest allowed string', input: '"ABCDEFGHIJKLMNOPQRSTUVWXYZABCD"' },
    { label: 'Long run: 30 letters', input: '"ZAGSWKNRAPCHSYCTEUQIFHCKBZCQSZ"' },
  ],
}

// The problem visual: drawn at each trace frame and, through edgeCases, for each edge case.
const renderStateVisual = ({ run, step }) => {
  const chars = [...run.input]
  return <>
    <IndexedSequence label="s" length={chars.length} valueAt={i => chars[i]} active={step.index} />
    <output aria-label="Counts">{`Base LCT: ${step.base}. ${step.gain === null ? '' : `Gain under this option: ${step.gain}.`}`}</output>
  </>
}

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderStateVisual({ run, step: run.frames.at(-1) }),
}

export default function MaxSubsequencesAfterInsert() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderStateVisual} renderReasoning={() => <>
    <p>Inserting L at the front creates one new LCT for every CT pair already present. Inserting T at the end is symmetric and uses LC pairs.</p>
    <p>Inserting C is best where the number of L before it times the number of T after it is largest.</p>
  </>} />
}
