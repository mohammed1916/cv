import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace'
import { buildTrace, parseInput, code, python, phases } from './algorithm'
import edgeCaseData from './edgeCaseData.json'
import storyGuide from './storyGuide.json'
import { edgeExamples } from './learningSteps'
import OverviewVisual from './OverviewVisual';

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
};

// Visual for a recorded frame; the trace and the edge-case panel both draw with it.
const renderVisual = ({ run, step }) => {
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
    }

// Edge cases whose example input parses with this folder's parseInput; the rest are left out.
const parseableCases = edgeCaseData.cases.filter(item => {
  try { parseInput(item.inputExample); return true } catch { return false }
})
const edgeCases = {
  requirements: parseableCases.filter(item => item.origin === 'requirements'),
  strategy: parseableCases.filter(item => item.origin !== 'requirements'),
  tags: edgeCaseData.tags,
  build: text => buildTrace(parseInput(text)),
  renderVisual: (item, run) => renderVisual({ run, step: run.frames.at(-1) }),
}

export default function Problem1942Visualizer() {
  return (
    <GuidedProblemWorkspace
      renderOverview={() => <OverviewVisual />}
      definition={definition} edgeCases={edgeCases}
      renderVisual={renderVisual}
      renderReasoning={({ step }) => <>
        <p>{step.message}</p>
        <p>{storyGuide.strategy}</p>
      </>}
    />
  )
}
