import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import { parseInput, buildTrace, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'build', label: 'Write', description: 'Write n, then 2n, then 3n one after another.' },
    { id: 'sort', label: 'Sort', description: 'Sort the digits of the joined text.' },
    { id: 'join', label: 'Compare', description: 'Compare the sorted digits with 1 to 9.' },
    { id: 'done', label: 'Result', description: 'Fascinating when the digits are exactly 1 to 9, each once.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n (an integer from 100 to 999)',
  url: 'https://leetcode.com/problems/check-if-the-number-is-fascinating/',
  complexity: 'O(1) for three-digit numbers. The check touches nine digit slots at most.',
  question: "Given a three-digit number, decide whether concatenating it with its double and triple produces each digit from 1 to 9 exactly once.",
  approaches: [
    { name: "Concatenate and check digits", intuition: "Build the concatenated string and check that every digit from 1 to 9 appears once.", time: "O(1)", space: "O(1)" },
  ],
  examples: [
    { label: 'Three-digit check', input: '{"n":192}' },
    { label: 'Not fascinating', input: '{"n":100}' },
    { label: 'Largest three-digit n', input: '{"n":999}' },
    { label: 'Repeated digits', input: '{"n":111}' },
    { label: 'Fascinating 327', input: '{"n":327}' },
  ],
}

const DIGITS = [1, 2, 3, 4, 5, 6, 7, 8, 9]

const renderVisual = ({ run, step }) => {
    // The joined text is shown in three blocks: n, then 2n, then 3n. Below it, each digit 1 to 9 is ticked when present once.
    const n = run.input.n
    const parts = [String(n), String(2 * n), String(3 * n)]
    const text = step.text ?? ''
    const counts = Object.fromEntries(DIGITS.map(d => [d, [...text].filter(ch => ch === String(d)).length]))
    return <section aria-label="Joined digits" style={{ display: 'grid', gap: 10 }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {parts.map((p, i) => <div key={i} style={{ padding: '6px 10px', borderRadius: 6, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--text)' }}>
          <small style={{ color: 'var(--text-muted)' }}>{['n', '2n', '3n'][i]}</small><div><code>{p}</code></div></div>)}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(9, 1fr)', gap: 4 }}>
        {DIGITS.map(d => <div key={d} style={{ textAlign: 'center', padding: 6, borderRadius: 6, border: '1px solid var(--border)', color: 'var(--text)', background: counts[d] === 1 ? 'var(--primary-glow)' : 'var(--surface)' }}>
          <div>{d}</div><small>{counts[d]}×</small></div>)}
      </div>
      <p style={{ margin: 0, color: 'var(--text)' }}>{step.message}</p>
    </section>
  }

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

export default function FascinatingNumber() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisual} renderReasoning={({ step }) => <p>{step.message}</p>} />
}
