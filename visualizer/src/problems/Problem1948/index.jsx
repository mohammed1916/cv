import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1948',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON array of folder paths (e.g. [["a"],["a","x"],["b"],["b","x"]])',
  url: 'https://leetcode.com/problems/delete-duplicate-folders-in-system/',
  complexity: 'O(total path length · log) time for the signature sort and hash counts. The visualization caps input at 12 paths.',
  question: "Remove every folder that has an identical non-empty twin in the folder tree, along with its subtree.",
  approaches: [
    { name: "Subtree signatures", intuition: "Give each folder a signature from its sorted children, mark duplicates by signature, and delete marked folders.", time: "O(total path length * log)", space: "O(n)" },
  ],
  examples: [
    { label: 'Identical branches', input: JSON.stringify(edgeExamples.identicalPair) },
    { label: 'Different subtrees', input: JSON.stringify(edgeExamples.differentSubtrees) },
    { label: 'Nested duplicate', input: JSON.stringify(edgeExamples.nested) },
    { label: 'Only inner folders match', input: JSON.stringify(edgeExamples.onlyInner) },
    { label: 'Child order', input: JSON.stringify(edgeExamples.childOrder) },
  ],
}

export default function Problem1948Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <>
      <table aria-label="Folder signatures" style={{ borderCollapse: 'collapse', width: '100%' }}>
        <thead><tr><th style={{ textAlign: 'left' }}>Folder</th><th style={{ textAlign: 'left' }}>Signature</th><th>Seen</th></tr></thead>
        <tbody>{step.rows.map((r, i) => {
          const dup = r.repeats > 1
          const deleted = step.marked.some(p => p.length <= r.path.length && p.every((n, k) => n === r.path[k]))
          return <tr key={i} style={{ background: deleted ? 'color-mix(in srgb, var(--error) 16%, transparent)' : dup ? 'color-mix(in srgb, var(--primary) 14%, transparent)' : 'transparent' }}>
            <td style={{ fontFamily: 'monospace' }}>/{r.path.join('/')}</td><td style={{ fontFamily: 'monospace' }}>{r.sig || '(empty)'}</td><td style={{ textAlign: 'center' }}>{r.repeats}</td>
          </tr>
        })}</tbody>
      </table>
      <p>Red rows are marked for deletion with their subfolders. Blue rows are signatures seen more than once.</p>
      {step.out && <output aria-label="Remaining folders">Remaining: {step.out.map(p => '/' + p.join('/')).join('  ') || 'none'}</output>}
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
