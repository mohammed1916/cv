import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import edgeCaseData from './edgeCaseData.json'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'split', label: 'Split s', description: 'Cut s into equal blocks.' },
    { id: 'bag', label: 'Fill bag', description: 'Put each block of s into the bag.' },
    { id: 'match', label: 'Match t', description: 'Take one matching block from the bag for each block of t.' },
    { id: 'missing', label: 'Missing block', description: 'A block of t is not left in the bag.' },
    { id: 'done', label: 'Complete', description: 'Every block of t was matched.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'JSON object: { "s": string, "t": string, "k": divisor of the length }',
  url: 'https://leetcode.com/problems/rearrange-k-substrings-to-form-target-string/',
  complexity: 'O(n) time and O(n) space for the block counts.',
  question: "Rearrange k substrings of a string to form a target string, using the allowed block moves.",
  approaches: [
    { name: "Count blocks", intuition: "Count the blocks of each type in the string and in the target, then compare the counts.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Reversed six letters, k three', input: '{"s":"abcdef","t":"fedcba","k":3}' },
    { label: 'Eight letters, k four', input: '{"s":"xyzxyzxy","t":"yzxyzxyx","k":4}' },
    { label: 'Example 3', input: '{"s":"abcd","t":"acbd","k":2}' },
    { label: 'Single letter', input: '{"s":"a","t":"a","k":1}' },
    { label: 'Equal strings', input: '{"s":"aaaa","t":"aaaa","k":2}' },
    { label: 'Longest string, k four', input: '{"s":"abcdefghijkl","t":"lkjihgfedcba","k":4}' },
    { label: 'Long run: 12 letters', input: '{"s":"gatkjekjbsfo","t":"ofsbjkejktag","k":3}' },
  ],
}

const renderVisualStep = ({ run, step }) => {
    const { s, t } = run.input
    const roles = i => (step.side === 's' && i >= step.from && i < step.to ? 'block' : '')
    const tRoles = i => (step.side === 't' && i >= step.from && i < step.to ? (step.phase === 'missing' ? 'mismatch' : 'block') : '')
    return <>
      <IndexedSequence label="s" length={s.length} valueAt={i => s[i]} roleAt={roles} />
      <IndexedSequence label="t" length={t.length} valueAt={i => t[i]} roleAt={tRoles} />
      <output aria-label="Bag">{`Bag: ${Object.entries(step.bag).map(([block, c]) => `"${block}" x${c}`).join(', ') || 'empty'}`}</output>
    </>
  }


const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function RearrangeSubstrings() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} edgeCases={edgeCases} definition={definition} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Rearranging blocks does not change which blocks exist, so s and t must contain the same blocks with the same counts.</p>
    <p>Matching t against a bag of s blocks checks exactly that, one block at a time.</p>
  </>} />
}
