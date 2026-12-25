import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import BinaryTreeLane from '../../components/shared/BinaryTreeLane'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Root', description: 'Start at the root with no digit parities set.' },
    { id: 'flip', label: 'Flip digit', description: 'Toggle this node digit in the set of odd-count digits.' },
    { id: 'count', label: 'Palindrome', description: 'At a leaf, at most one odd-count digit means the path counts.' },
    { id: 'reject', label: 'Not palindrome', description: 'At a leaf with two or more odd-count digits, the path does not count.' },
    { id: 'done', label: 'Complete', description: 'Report the number of pseudo-palindromic paths.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object with values: level-order digits 1-9 (null = missing)',
  url: 'https://leetcode.com/problems/pseudo-palindromic-paths-in-a-binary-tree/',
  complexity: 'O(n) time and O(h) stack space, using a 10-bit parity mask. The visualization caps input at 15 entries.',
  question: "Count root-to-leaf paths whose digits can be rearranged into a palindrome.",
  approaches: [
    { name: "DFS with a parity mask", intuition: "Keep one bit per digit for odd counts; a path passes when at most one bit is set at a leaf.", time: "O(n)", space: "O(h) for the recursion depth" },
  ],
  examples: [
    { label: 'Example 1', input: '{"values":[2,3,1,3,1,null,1]}' },
    { label: 'Example 2', input: '{"values":[2,1,1,1,3,null,null,null,null,null,1]}' },
    { label: 'Single node', input: '{"values":[1]}' },
    { label: 'Equal values', input: '{"values":[2,2,2]}' },
    { label: 'Largest: 15 nodes', input: '{"values":[9,9,9,9,9,9,9,9,9,9,9,9,9,9,9]}' },
    { label: 'Long run: 15 nodes with gaps', input: '{"values":[3,1,null,3,8,7,6,6,8,4,2,null,null,2,4]}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const roles = {}
    if (step.node !== null) roles[step.node] = 'active'
    return <>
      <BinaryTreeLane title="Tree (digits)" root={run.root} roles={roles} />
      <output aria-label="Odd-count digits">{`Odd-count digits on this path: ${step.odd.join(', ') || 'none'}`}</output>
      <output aria-label="Palindrome paths">{`Pseudo-palindromic paths so far: ${step.count}`}</output>
    </>
  }

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function PseudoPalindromicPaths() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>A multiset of digits can be arranged as a palindrome when at most one digit appears an odd number of times.</p>
    <p>A 10-bit mask records the parity of each digit along the path, so toggling a digit is one XOR and the test is a single bit check.</p>
  </>} />
}
