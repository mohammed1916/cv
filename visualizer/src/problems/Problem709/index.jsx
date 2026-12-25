import OverviewVisual from './OverviewVisual'
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Nothing is shifted yet.' },
    { id: 'shift', label: 'Shift', description: 'An uppercase letter moves 32 code units up.' },
    { id: 'keep', label: 'Keep', description: 'Every other character is copied as it is.' },
    { id: 'done', label: 'Complete', description: 'Return the joined output.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Text (JSON string)',
  intuition: 'We check each character, shift only the uppercase letters down to lowercase, and repeat until the string ends.',
  url: 'https://leetcode.com/problems/to-lower-case/',
  complexity: 'O(n) time and O(n) space for the output.',
  question: "Convert every capital letter in a string to lowercase and leave other characters unchanged.",
  approaches: [
    { name: "Character shift", intuition: "Shift each uppercase letter's code by the fixed ASCII offset.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Mixed', input: '"Quiet NIGHT, 42!"' },
    { label: 'Symbols', input: '"[ZED]@"' },
    { label: 'Single letter', input: '"A"' },
    { label: 'Repeated characters', input: '"aaaaa"' },
    { label: 'Longest allowed, one symbol', input: '"~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~"' },
    { label: 'Long run: 100 characters', input: '"PW:vvgz21=N93dt|;(\'CPWX(7PvL\\\\lz B=eqw||JVo@H9RULMUNi^[(+df]ut{oXZ|PEZe.%+!J:l\\\\Q{2PZACyCu>o|+3Zg*L&*:"' },
  ],
}

export default function ToLowerCase() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} definition={definition} renderVisual={({ run, step }) => <>
    <IndexedSequence label="Input characters (the current one is marked)" length={run.input.length} active={step.index}
      valueAt={i => run.input[i]}
      roleAt={i => (i < step.index ? (/[A-Z]/.test(run.input[i]) ? 'shifted' : 'kept') : '')} />
    <p><strong>Output so far:</strong> <code>{step.out || '(empty)'}</code></p>
    <output aria-label="Step">{step.message}</output>
  </>} renderReasoning={() => <>
    <p>Uppercase letters A to Z have codes 65 to 90. Adding 32 gives the matching lowercase letter, while all other characters pass through unchanged.</p>
  </>} />
}
