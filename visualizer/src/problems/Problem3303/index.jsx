import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set up the window length.' },
    { id: 'window', label: 'Window', description: 'Compare this window with the pattern.' },
    { id: 'reject', label: 'Reject', description: 'The window has two or more mismatches.' },
    { id: 'match', label: 'Match', description: 'The window has at most one mismatch.' },
    { id: 'done', label: 'Complete', description: 'No window qualifies.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Text and pattern (JSON object with s and pattern)',
  url: 'https://leetcode.com/problems/find-the-occurrence-of-first-almost-equal-substring/',
  complexity: 'O(n * m) time and O(1) space in this trace. The visualization caps s at 40 characters.',
  question: "Find the first position where a pattern occurs in a string with at most one mismatched letter.",
  approaches: [
    { name: "Check each start", intuition: "For each start position, compare the pattern and count mismatches, stopping after the second one.", time: "O(n * m)", space: "O(1)" },
  ],
  examples: [
    { label: 'Pattern with a gap', input: '{"s":"xaxbxcx","pattern":"xbx"}' },
    { label: 'Repeating pattern', input: '{"s":"kmkmkmk","pattern":"mkm"}' },
    { label: 'No match', input: '{"s":"abcd","pattern":"dba"}' },
    { label: 'Shortest s', input: '{"s":"ab","pattern":"a"}' },
    { label: 'Every window matches exactly', input: '{"s":"aaaaaa","pattern":"aaaaa"}' },
    { label: 'Longest pattern, one shorter than s', input: '{"s":"abcdefghijklmnopqrstuvwxyzabcdefghijklmn","pattern":"abcdefghijklmnopqrstuvwxyzabcdefghijklm"}' },
    { label: 'Long run: 40 and 15 letters', input: '{"s":"ipsxakhhrrchaoszkpsivoevnsptfpclawzjlaka","pattern":"xakhhrrchaoszkp"}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => {
  const inWindow = i => step.start >= 0 && i >= step.start && i < step.start + step.length
  return <>
    <IndexedSequence label="Text s" length={run.input.s.length} valueAt={i => run.input.s[i]} active={step.start >= 0 ? step.start : -1}
      roleAt={i => (inWindow(i) ? 'window' : '')} />
    <output aria-label="Window">{`Pattern: ${run.input.pattern}, mismatches in window: ${step.mismatches}`}</output>
  </>
}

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

export default function FirstAlmostEqual() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={({ step }) => <>
    <p>{step.message}</p>
    <p>Stopping at the second mismatch keeps each window's check short, and a window with at most one mismatch is almost equal to the pattern.</p>
  </>} />
}
