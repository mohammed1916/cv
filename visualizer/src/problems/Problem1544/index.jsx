import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1544', phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Letter string',
  url: 'https://leetcode.com/problems/make-the-string-great/',
  complexity: 'O(n) time and O(n) space: each letter is pushed or popped at most once.',
  question: "Remove adjacent pairs of the same letter in different cases until none remain.",
  approaches: [
    { name: "Stack reduction", intuition: "Push each letter and pop when it cancels the top one.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Entire string cancels', input: 'pPqQ' },
    { label: 'Single letter', input: 'k' },
    { label: 'Same case survives', input: 'bBbb' },
    { label: 'Partial cancel', input: 'MaAcdD' },
    { label: 'Cascading removals', input: 'dcCDeE' },
    { label: 'Nothing cancels', input: 'mNoP' },
  ],
}

const renderVisual = ({ run, step }) => {
      const s = run.input
      const { index, char, stack, top } = step.snapshot
      return <>
        <div role="img" aria-label="Input letters" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {[...s].map((ch, i) => <span key={i} style={{
            padding: '4px 6px', fontFamily: 'monospace', color: 'var(--text)',
            border: `${i === index ? 2 : 1}px solid ${i === index ? 'var(--text)' : 'var(--border)'}`,
            opacity: index !== null && index !== undefined && i < index ? 0.5 : 1,
          }}>{ch}</span>)}
        </div>
        <p>{char ? `Current letter: ${char}. Stack top: ${top ?? 'empty'}.` : 'The stack starts empty.'}</p>
        <div role="img" aria-label="Stack" style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, minHeight: 40 }}>
          {stack.length === 0 ? <em>empty stack</em> : stack.map((ch, i) => <span key={i} style={{
            padding: '4px 8px', width: 'fit-content', fontFamily: 'monospace', color: 'var(--text)',
            border: `1px solid ${i === stack.length - 1 ? 'var(--text)' : 'var(--border)'}`,
          }}>{ch}</span>)}
        </div>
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

export default function MakeStringGreat() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Only the top matters:</strong> a letter can cancel only the letter directly before it in the reduced prefix, so a stack is enough.</p>
      <p><strong>Cascading cancellations:</strong> after a pop, the new top may now cancel the next letter, which the loop handles naturally.</p>
    </>} />
}
