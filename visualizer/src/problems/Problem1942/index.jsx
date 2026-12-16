import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import storyguide from './storyGuide.json'
import LearningScenes, { getLearningSteps } from './LearningScenes'
import { edgeExamples } from './learningSteps'

const definition = {
  number: '1942',
  phases,
  parse: parseInput,
  build: buildTrace,
  code,
  python,
  inputLabel: 'JSON object with times ([arrival, leaving] pairs) and targetFriend (an index)',
  url: 'https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/',
  complexity: 'O(n log n) for the sorted events and a sorted free list; the visualization keeps the list small.',
  question: "Find the number of the chair that the friend with a given arrival time takes when chairs are reused as people leave.",
  approaches: [
    { name: "Two heaps on time events", intuition: "Sort arrivals and departures, keep free chairs in a min-heap and occupied chairs in a heap by leave time.", time: "O(n log n)", space: "O(n)" },
  ],
  examples: [
    { label: 'Departure at arrival time', input: JSON.stringify(edgeExamples.sameMoment) },
    { label: 'Target arrives first', input: JSON.stringify(edgeExamples.firstArrival) },
    { label: 'Everyone still seated', input: JSON.stringify(edgeExamples.allOccupied) },
    { label: 'Lowest free chair', input: JSON.stringify(edgeExamples.lowestFree) },
    { label: 'Two leave together', input: JSON.stringify(edgeExamples.twoLeave) },
    { label: 'Two friends', input: JSON.stringify(edgeExamples.twoFriends) },
  ],
}

export default function Problem1942Visualizer() {
  return <GuidedProblemWorkspace
    definition={definition}
    storyguide={storyguide}
    getLearningSteps={getLearningSteps}
    renderLearningScene={props => <LearningScenes key={props.scene.id} {...props} />}
    renderVisual={({ run, step }) => {
      const maxChair = Math.max(-1, ...Object.keys(step.occupied).map(Number), ...Object.values(step.chairOf))
      const chairs = Array.from({ length: maxChair + 2 }, (_, i) => i)
      return <>
        <div aria-label="Chairs" style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
          {chairs.map(c => {
            const who = step.occupied[c]
            return <div key={c} style={{ width: 56, textAlign: 'center', padding: '6px 4px', borderRadius: 6, border: c === step.chosen ? '2px solid var(--primary)' : '1px solid var(--border)', background: who !== undefined ? 'color-mix(in srgb, var(--success, #16a34a) 18%, var(--surface2))' : 'var(--surface2)' }}>
              <div style={{ fontSize: '.7rem', color: 'var(--text-muted)' }}>chair {c}</div>
              <strong>{who !== undefined ? `friend ${who}` : 'free'}</strong>
            </div>
          })}
        </div>
        <p>Event at time {step.event ? step.event.time : '-'}: {step.event ? (step.event.kind === 1 ? 'arrival' : 'departure') : ''} of friend {step.event ? step.event.friend : '-'}. Target friend: {run.input.targetFriend}.</p>
        {step.result !== null && <output aria-label="Chair">Target sits on chair {step.result}</output>}
      </>
    }}
    renderReasoning={({ step }) => <p>{step.message}</p>}
  />
}
