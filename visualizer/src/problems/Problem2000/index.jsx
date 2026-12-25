import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual';

const definition = {
  number: '2000',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Word and character (JSON)',
  url: 'https://leetcode.com/problems/reverse-prefix-of-word/',
  complexity: 'O(n) time and O(n) space for the character copy.',
  question: "Reverse the prefix of a word that ends at the first occurrence of a given letter.",
  approaches: [
    { name: "Find and reverse", intuition: "Find the first occurrence and reverse that prefix.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Boundary late', input: '{"word":"leetcode","ch":"e"}' },
    { label: 'Absent letter', input: '{"word":"example","ch":"z"}' },
    { label: 'Boundary first', input: '{"word":"treasure","ch":"t"}' },
  ],
}

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ step }) => {
      const { chars, left, right, boundary, ch } = step.snapshot
      return <>
        <IndexedSequence label={`Word, reversing up to the first ${ch}`} length={chars.length} valueAt={i => chars[i]} active={right >= 0 ? right : boundary}
          roleAt={i => (i === left && left >= 0 ? 'l' : '') + (i === right && right >= 0 ? ' r' : '') + (i === boundary && boundary >= 0 && right < 0 ? 'boundary' : '')} />
        <p>{boundary >= 0 ? `Boundary at index ${boundary}.` : `${ch} does not occur, so nothing changes.`} {left >= 0 ? `Pointers: l = ${left}, r = ${right}.` : ''}</p>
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

export default function ReversePrefixOfWord() {
  return <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />} definition={definition} edgeCases={edgeCases}
    renderVisual={renderVisual}
    renderReasoning={() => <p>Only the prefix up to the first occurrence changes. Two pointers swap symmetric positions inside that prefix until they meet.</p>} />
}
