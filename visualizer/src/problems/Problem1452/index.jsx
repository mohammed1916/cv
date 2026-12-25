import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import OverviewVisual from './OverviewVisual'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Begin with an empty answer.' },
    { id: 'mask', label: 'Bitmasks', description: 'Turn each list into a bitmask.' },
    { id: 'scan', label: 'Scan', description: 'Check whether another mask contains this one.' },
    { id: 'keep', label: 'Keep', description: 'Keep a person no other list contains.' },
    { id: 'done', label: 'Complete', description: 'Report the kept indexes.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with favorite_companies (list of lists of names, JSON)',
  url: 'https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/',
  complexity: 'O(n^2) mask checks for n lists. The visualization caps input at 6 lists.',
  question: "List the people whose favourite companies are not a subset of another person's list.",
  approaches: [
    { name: "Bitmask subset check", intuition: "Represent each list as a bitmask and test whether any other list contains it.", time: "O(n^2)", space: "O(n)" },
  ],
  examples: [
    { label: 'Example 1', input: '{"favorite_companies":[["leetcode","google","facebook"],["google","microsoft"],["google","facebook"],["google"],["amazon"]]}' },
    { label: 'Example 2', input: '{"favorite_companies":[["leetcode","google","facebook"],["leetcode","amazon"],["facebook","google"]]}' },
    { label: 'One list, one company', input: '{"favorite_companies":[["ibm"]]}' },
    { label: 'Shared companies', input: '{"favorite_companies":[["aa","bb"],["aa","cc"]]}' },
    { label: 'Largest input: 6 lists of 4', input: '{"favorite_companies":[["ca","dd","ee","ff"],["caa","dd","ee","ff"],["caaa","dd","ee","ff"],["caaaa","dd","ee","ff"],["caaaaa","dd","ee","ff"],["caaaaaa","dd","ee","ff"]]}' },
    { label: 'Long run: 6 lists', input: '{"favorite_companies":[["mn","ab","cd","ef"],["gh","ef","cd","mn"],["gh","ab","ef","cd"],["ab","ij","kl","gh"],["ab","kl","op","mn"],["mn","ab","op","ij"]]}' },
  ],
}

const renderVisualStep = ({ run, step }) => <>
    <table aria-label="Lists and bitmasks">
      <thead><tr><th>Person</th><th>Companies</th><th>Bitmask</th><th>Status</th></tr></thead>
      <tbody>{run.lists.map((list, i) => <tr key={i} data-role={i === step.current ? 'active' : undefined}>
        <td>{i}</td>
        <td>{list.join(', ')}</td>
        <td>{step.masks[i] === null ? '-' : step.masks[i].toString(2).padStart(Math.max(1, step.bits.length), '0')}</td>
        <td>{step.kept.includes(i) ? 'kept' : i === step.current && step.beatenBy !== -1 ? `inside ${step.beatenBy}` : ''}</td>
      </tr>)}</tbody>
    </table>
    <output aria-label="Companies">{`Bits: ${step.bits.map(([name, bit]) => `${name}=${bit}`).join(', ') || 'none yet'}`}</output>
  </>

const edgeCases = {
  requirements: edgeCaseData.cases.filter(item => item.origin === 'requirements'),
  strategy: edgeCaseData.cases.filter(item => item.origin === 'strategy'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisualStep({ run, step: run.frames.at(-1) }),
}

export default function FavoriteCompanies() {
  return <GuidedProblemWorkspace edgeCases={edgeCases} definition={definition} renderOverview={() => <OverviewVisual />} renderVisual={renderVisualStep} renderReasoning={() => <>
    <p>Each company gets a bit, so a list is a mask. List i is contained in list j exactly when every bit of i is also set in j, which is one AND and one comparison.</p>
    <p>A person is kept only when no other list contains theirs. Two identical lists are never allowed, so a contained list always has a strictly larger partner.</p>
  </>} />
}
