import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1962',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with piles and k (e.g. {"piles":[7],"k":1})',
  url: 'https://leetcode.com/problems/remove-stones-to-minimize-the-total/',
  complexity: 'O(n + k log n) time: heapify once, then one sift-down per operation.',
  question: "Repeatedly reduce the heaviest pile by taking away roughly half of it, and report the smallest total after a fixed number of operations.",
  approaches: [
    { name: "Max-heap", intuition: "Keep the piles in a max-heap; each operation takes the largest pile and leaves its ceiling-half.", time: "O(k log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'One pile, odd', input: '{"piles":[7],"k":1}' },
    { label: 'Unit piles', input: '{"piles":[1,1,1],"k":3}' },
    { label: 'Tied maxima', input: '{"piles":[9,9,2],"k":2}' },
    { label: 'Repeated halving', input: '{"piles":[8],"k":3}' },
    { label: 'Largest pile first', input: '{"piles":[9,4],"k":1}' },
    { label: 'Long run: eight piles', input: '{"piles":[52,5,98,59,84,77,10,83],"k":12}' },
  ],
}

export default function Problem1962Visualizer() {
  return <GuidedProblemWorkspace
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    definition={definition}
    renderVisual={({ step }) => <>
      <div aria-label="Max heap in array form" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        {step.heap.map((v, i) => <div key={i} style={{ minWidth: 52, textAlign: 'center', padding: '6px 8px', borderRadius: 8, border: i === 0 ? '2px solid var(--primary)' : '1px solid var(--border)', background: 'var(--surface2)' }}>
          <div style={{ fontSize: '.7rem', color: 'var(--text-muted)' }}>[{i}]</div><strong>{v}</strong>
        </div>)}
      </div>
      <p>Index 0 is the largest pile (blue outline). Each operation halves it and the heap re-sorts that value down.</p>
      <output aria-label="Total stones">Total stones: {step.heap.reduce((a, b) => a + b, 0)}</output>
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
