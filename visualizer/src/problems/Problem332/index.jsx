import withProblemStory from '../../components/shared/withProblemStory';
import GuidedProblemWorkspace from '../../components/shared/GuidedProblemWorkspace';
import { defineWorkspaceAlgorithm, assertWorkspaceRun } from '../../components/shared/workspaceAlgorithm';
import storyGuide from './storyGuide.json';
import authoredExamples from '../../config/examples/reconstruct-itinerary.js';
import { phases, parseInput, buildTrace, code, python, pythonLineMap } from './algorithm';
import ReconstructItineraryScene from './ReconstructItineraryScene';

const algorithm = defineWorkspaceAlgorithm({ phases, code, python, pythonLineMap })

const definition = {
  ...algorithm,
  number: '332',
  parse: parseInput,
  build: parsed => assertWorkspaceRun(algorithm, buildTrace(parsed)),
  inputLabel: 'Tickets (JSON list of [from, to] pairs)',
  examples: authoredExamples.map(example => ({ label: example.label, input: JSON.stringify(example.tickets) })),
  complexity: 'Time is O(E log E) for E tickets, dominated by sorting, when each airport keeps its destinations in a pointer-advanced list. The Python sketch uses pop(0), which adds O(degree) per removal. Space is O(E).',
  question: 'Given one-way tickets between airports, arrange all of them into a single trip that starts at JFK. When several trips are possible, choose the one whose airport sequence is alphabetically smallest.',
  approaches: [
    { name: 'Hierholzer walk with sorted adjacency', intuition: 'Always take the smallest unused ticket. When an airport runs out of tickets, record it as a dead end. Reverse the dead ends to get the trip.', time: 'O(E log E)', space: 'O(E)' },
  ],
}

function ReconstructItineraryVisualizer() {
  return <GuidedProblemWorkspace definition={definition} renderVisual={({ run, step }) => <ReconstructItineraryScene run={run} step={step} />} />
}

export default withProblemStory(ReconstructItineraryVisualizer, storyGuide);
