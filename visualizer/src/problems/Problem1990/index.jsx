import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1990',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Experiment rows [id, platform, name] (JSON)',
  url: 'https://leetcode.com/problems/count-the-number-of-experiments/',
  complexity: 'SQL: a 9-row cross join, one left join on two columns, then a grouped count.',
  question: "Count the experiments on each platform for each combination of experiment type and platform.",
  approaches: [
    { name: "Group and pivot", intuition: "Group experiments by platform and type, counting each combination.", time: "O(n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Repeated cell', input: '[[11,"IOS","Reading"],[12,"IOS","Reading"],[13,"IOS","Reading"]]' },
    { label: 'One experiment', input: '[[1,"Web","Sports"]]' },
    { label: 'Empty table', input: '[]' },
  ],
}

const PLATFORMS = ['Android', 'IOS', 'Web']
const NAMES = ['Reading', 'Sports', 'Programming']

export default function CountTheNumberOfExperiments() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />} renderVisual={({ step }) => {
    const { rows, matched, counts } = step.snapshot
    const countAt = (p, n) => {
      const row = counts.find(([cp, cn]) => cp === p && cn === n)
      return row ? row[2] : null
    }
    return <>
      <table aria-label="Counts per platform and experiment name" style={{ borderCollapse: 'collapse', fontFamily: 'monospace', color: 'var(--text)' }}>
        <thead><tr><th style={{ padding: '4px 8px' }} /> {NAMES.map(n => <th key={n} style={{ border: '1px solid var(--border)', padding: '4px 8px' }}>{n}</th>)}</tr></thead>
        <tbody>{PLATFORMS.map(p => <tr key={p}>
          <th style={{ border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'left' }}>{p}</th>
          {NAMES.map(n => <td key={n} style={{ border: '1px solid var(--border)', padding: '4px 8px', textAlign: 'center', background: countAt(p, n) === 0 ? 'var(--surface2)' : 'transparent' }}>{countAt(p, n) ?? '·'}</td>)}
        </tr>)}</tbody>
      </table>
      <p>Stage: {matched.length ? 'the join has matched every combination' : 'cross join of platforms and names'}. Stage counts show <strong>{rows.length}</strong> experiment rows; combinations with no rows show 0.</p>
    </>
  }} renderReasoning={() => <p>The cross join makes every combination exist first. The left join then attaches experiments, so a combination without experiments still appears and counts 0.</p>} />
}
