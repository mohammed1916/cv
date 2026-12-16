import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'

const definition = {
  number: '1921',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with dist and speed arrays (e.g. {"dist":[1,3,4],"speed":[1,1,1]})',
  url: 'https://leetcode.com/problems/eliminate-maximum-number-of-monsters/',
  complexity: 'O(n log n) time to sort the arrival minutes; the scan is linear.',
  question: "Shoot monsters one per minute so that as many as possible reach you before they arrive.",
  approaches: [
    { name: "Arrival times then sort", intuition: "Compute each monster's arrival minute, sort, and stop at the first time that is not reachable in time.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Tie at minute 1', input: '{"dist":[1,1],"speed":[1,1]}' },
    { label: 'Arrival at a shot minute', input: '{"dist":[1,2,2],"speed":[1,1,1]}' },
    { label: 'Single monster', input: '{"dist":[9],"speed":[2]}' },
    { label: 'Fast and rounded arrivals', input: '{"dist":[5,9,3],"speed":[2,3,10]}' },
    { label: 'Unsorted arrivals', input: '{"dist":[6,2,4],"speed":[1,1,1]}' },
    { label: 'Eight monsters, all eliminated', input: '{"dist":[1,2,3,4,5,6,7,8],"speed":[1,1,1,1,1,1,1,1]}' },
  ],
}

export default function Problem1921Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ step }) => <>
      <table aria-label="Arrival race" style={{ borderCollapse: 'collapse' }}>
        <thead><tr><th>Shot</th><th>Shot minute</th><th>Arrival minute</th><th>Outcome</th></tr></thead>
        <tbody>{step.sorted.map((t, i) => {
          const current = i === step.i
          return <tr key={i} style={{ background: current ? 'color-mix(in srgb, var(--primary) 18%, transparent)' : 'transparent' }}>
            <td>{i}</td><td>{i}</td><td>{t}</td><td>{current ? (step.lost ? 'arrives first: loss' : 'shot first') : (i < step.i || step.i < 0 ? 'eliminated' : '')}</td>
          </tr>
        })}</tbody>
      </table>
      {step.result !== null && <output aria-label="Eliminated">Eliminated: {step.result}</output>}
    </>}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
