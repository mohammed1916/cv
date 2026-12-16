import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1995',
  phases, parse: parseInput, build: buildTrace, code, python,
  inputLabel: 'Integer array of length 4 to 30 (JSON)',
  url: 'https://leetcode.com/problems/count-special-quadruplets/',
  complexity: 'O(n^4) in this direct form (n is capped at 30 here); a pair-sum table would reduce it.',
  question: "Count quadruples of indices with a + b + c = d over the array.",
  approaches: [
    { name: "Pair sums with a hash map", intuition: "Count pair sums in a map and combine each pair with the difference of the remaining pair.", time: "O(n^2)", space: "O(n^2)" },
  ],
  examples: [
    { label: 'Smallest valid input', input: JSON.stringify(edgeExamples.smallest) },
    { label: 'Repeated values', input: JSON.stringify(edgeExamples.repeated) },
    { label: 'No earlier triple', input: JSON.stringify(edgeExamples.noTriple) },
    { label: 'Later index is not earlier', input: JSON.stringify(edgeExamples.laterNotEarlier) },
    { label: 'Several triples for one target', input: JSON.stringify(edgeExamples.manyTriples) },
    { label: 'Domain bounds', input: JSON.stringify(edgeExamples.bounds) },
  ],
}

export default function CountSpecialQuadruplets() {
  return <GuidedProblemWorkspace definition={definition} storyguide={storyguide} getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => {
      const { nums, d, quad, count, found } = step.snapshot
      const inQuad = i => (quad ? quad.includes(i) : false)
      return <>
        <div aria-label="Values by index" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {nums.map((v, i) => <span key={i} style={{
            border: `${i === d ? 2 : 1}px solid ${i === d ? 'var(--primary)' : 'var(--border)'}`,
            borderRadius: 4, padding: '2px 8px', fontFamily: 'monospace', color: 'var(--text)',
            background: inQuad(i) ? 'var(--primary-glow)' : 'transparent',
          }}>[{i}] {v}</span>)}
        </div>
        <p>Current target index <strong>d = {d >= 0 ? d : '-'}</strong>. Quadruplets counted: <strong>{count}</strong>.</p>
        {found.length > 0 && <p>Latest: ({found[found.length - 1].join(', ')}).</p>}
      </>
    }}
    renderReasoning={() => <p>Each quadruplet is one index tuple, so the three earlier indices must be distinct and ordered. Every choice of d and an earlier triple is compared once.</p>} />
}
