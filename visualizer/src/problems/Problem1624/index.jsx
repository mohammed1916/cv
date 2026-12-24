import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'

const definition = {
  number: '1624',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with s, a lowercase string (JSON)',
  url: 'https://leetcode.com/problems/largest-substring-between-two-equal-characters/',
  complexity: 'O(n) time and O(1) extra space for a fixed 26-letter alphabet: one pass that stores each first position.',
  question: "Find the longest substring that lies strictly between two equal letters, or report -1 when no letter repeats.",
  approaches: [
    { name: "Record first positions", intuition: "Remember where each letter first appeared and measure to each later match.", time: "O(n)", space: "O(1) for 26 letters" },
  ],
  examples: [
    { label: 'Repeat with gap', input: '{"s":"bananas"}' },
    { label: 'No repeat', input: '{"s":"quartz"}' },
    { label: 'Adjacent endpoints', input: '{"s":"hello"}' },
    { label: 'Endpoints bound the word', input: '{"s":"kayak"}' },
    { label: 'Three letters tie', input: '{"s":"dcbaxdcb"}' },
    { label: 'Outer letters span most', input: '{"s":"zabzcdcyz"}' },
  ],
}

const renderVisual = ({ run, step }) => {
  const s = run.input.s
  const snap = step.snapshot
  const gap = snap.gap
  return <>
    <IndexedSequence label="Letters" length={s.length} valueAt={i => s[i]}
      active={snap.i ?? -1}
      roleAt={i => (gap && (i === gap.from || i === gap.to) ? 'match' : gap && i > gap.from && i < gap.to ? 'between' : '')} />
    <output aria-label="First positions">{snap.first.length ? snap.first.map(e => `${e.letter}@${e.index}`).join('  ') : 'no letters stored yet'}</output>
    <output aria-label="Best gap">{`Best gap so far: ${snap.best}`}</output>
  </>
}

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

export default function EqualEndsVisualizer() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases} renderVisual={renderVisual} renderReasoning={() => <>
    <p><strong>Remember the first copy:</strong> for each letter only its earliest position matters, because the widest gap for that letter always starts there.</p>
    <p><strong>Measure at each repeat:</strong> the letters strictly between two copies number their distance minus one.</p>
    <p><strong>Edge notes:</strong> a letter that appears once gives no gap, adjacent equal letters give an empty gap, and the widest gap may sit inside the string rather than at the ends.</p>
  </>} />
}
