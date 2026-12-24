import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python, phases } from './algorithm'

const definition = {
  number: '1545', phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n and k (JSON)',
  url: 'https://leetcode.com/problems/find-kth-bit-in-nth-binary-string/',
  complexity: 'O(n) time and O(1) space: one step per level, descending from S(n) to S(1).',
  question: 'Find the k-th bit of the n-th string built by repeatedly inverting and reversing.',
  intuition: 'Each level splits the string at its center. Left positions descend unchanged; right positions mirror and flip the bit.',
  approaches: [
    { name: 'Descend the recursive structure', intuition: 'Each level halves the position; mirror it when the position is in the right half and invert the bit.', time: 'O(n)', space: 'O(1)' },
  ],
  examples: [
    { label: 'Base level', input: '{"n":1,"k":1}' },
    { label: 'Mirror path', input: '{"n":2,"k":3}' },
    { label: 'Left descent', input: '{"n":4,"k":3}' },
    { label: 'Center of S6', input: '{"n":6,"k":32}' },
    { label: 'Last position of S5', input: '{"n":5,"k":31}' },
  ],
}

const renderVisual = ({ run, step }) => {
      const { n, k } = run.input
      const { level, pos, flips, mid, result } = step.snapshot
      return <>
        <p>{`Target: position ${k} of S${n}. Current level S${level}, position ${pos}, ${flips % 2 ? 'inverted' : 'not inverted'}.`}</p>
        <p>{mid !== undefined ? `Center of S${level} is position ${mid}, always 1 before inversion.` : 'Each level has a center bit set to 1.'}</p>
        {result !== undefined && result !== null && <p role="status">{`Answer bit: ${result}`}</p>}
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

export default function KthBitNthString() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition}
    renderVisual={renderVisual}
    renderReasoning={() => <>
      <p><strong>Structure:</strong> S(n) = S(n-1) + "1" + reverse(invert(S(n-1))). The center is always 1.</p>
      <p><strong>Right half:</strong> a position on the right maps to 2^n - k in the previous level, and the result is inverted. The left half is unchanged.</p>
    </>} />
}
