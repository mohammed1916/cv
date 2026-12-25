import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import OverviewVisual from './OverviewVisual'
import IndexedSequence from '../../components/shared/IndexedSequence'
import { template } from './templates'
import edgeCaseData from './edgeCaseData.json'
import { buildTrace, parseInput, code, python } from './algorithm'

const definition = {
  phases: [
    { id: 'start', label: 'Start', description: 'Set the total to zero.' },
    { id: 'term', label: 'Term', description: 'Add the ways when exactly j stages are used.' },
    { id: 'done', label: 'Complete', description: 'Report the total modulo 1e9+7.' },
  ],
  parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Object with n performers, x stages and y maximum score (JSON)',
  url: 'https://leetcode.com/problems/find-the-number-of-possible-ways-for-an-event/',
  complexity: 'O(n^2) time for the Stirling table. The visualization caps n at 8, x at 6 and y at 5.',
  question: "Count the ways that n performers can fill x stages and y awards, with every stage used at least once.",
  approaches: [
    { name: "Stirling table", intuition: "Build a table of ways to split items into groups, then combine it with the ways to order the groups.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'One performer', input: '{"n":1,"x":2,"y":3}' },
    { label: 'Five performers', input: '{"n":5,"x":2,"y":1}' },
    { label: 'Smallest values', input: '{"n":1,"x":1,"y":1}' },
    { label: 'Largest allowed values', input: '{"n":8,"x":6,"y":5}' },
    { label: 'x and y at their minimum', input: '{"n":4,"x":1,"y":1}' },
    { label: 'Long run: eight performers', input: '{"n":8,"x":3,"y":4}' },
  ],
}

// Visual for one run frame; the page and the edge-case panel draw with it.
const renderStep = ({ run, step }) => <>
    <IndexedSequence label="Terms by number of used stages" length={run.terms.length}
      valueAt={i => run.terms[i].term} active={Math.max(0, step.j - 1)}
      roleAt={i => (i + 1 <= step.j ? 'added' : '')} />
    <output aria-label="Running total">{`Running total: ${step.total}`}</output>
  </>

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

export default function EventWays() {
  return <GuidedProblemWorkspace renderOverview={() => <OverviewVisual />} template={template} edgeCases={edgeCases} definition={definition} renderVisual={renderStep} renderReasoning={() => <>
    <p>Performers are grouped by the stage they share. A group of performers that share a stage receives exactly one score.</p>
    <p>The number of ways to split n performers into j groups is a Stirling number, and the groups take distinct stages in P(x, j) ways.</p>
  </>} />
}
