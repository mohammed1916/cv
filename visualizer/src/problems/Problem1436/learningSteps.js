// Fixed example inputs for the requirement scenes. Each one isolates a single edge case the solver handles differently.
const longestChain = Array.from({ length: 20 }, (_, i) => [`Stop${i}`, `Stop${i + 1}`])

export const edgeExamples = {
  'edge-single-road': { roads: [['Turin', 'Nairobi']], answer: 'Nairobi' },
  'edge-first-road-answer': { roads: [['Accra', 'Zagreb'], ['Lagos', 'Accra']], answer: 'Zagreb' },
  'edge-last-road-answer': { roads: [['Hanoi', 'Kyoto'], ['Kyoto', 'Porto']], answer: 'Porto' },
  'edge-shuffled-roads': { roads: [['Mumbai', 'Oulu'], ['Pune', 'Mumbai'], ['Oulu', 'Riga']], answer: 'Riga' },
  'edge-repeated-departures': {
    roads: [['Accra', 'Lagos'], ['Accra', 'Dakar'], ['Lagos', 'Dakar'], ['Lagos', 'Dakar']],
    answer: 'Dakar',
  },
  'edge-branching-paths': {
    roads: [['Turin', 'Osaka'], ['Turin', 'Rimini'], ['Osaka', 'Hilo'], ['Rimini', 'Hilo']],
    answer: 'Hilo',
  },
  'edge-longest-chain': { roads: longestChain, answer: 'Stop20' },
  'edge-no-destination': { roads: [['Turin', 'Osaka'], ['Osaka', 'Turin']], answer: null },
}

const REQUIREMENT_TEXT = {
  'edge-single-road': 'Only one road exists, so its departure city is marked and its arrival city never is. The answer is the arrival city, Nairobi.',
  'edge-first-road-answer': 'The first road already arrives at a city that never departs. The search can stop on its first road, and the answer is Zagreb.',
  'edge-last-road-answer': 'The first road arrives at Kyoto, which departs, so the search moves on. The last road arrives at Porto, which never departs, so the answer is Porto.',
  'edge-shuffled-roads': 'The roads are not listed in travel order, and the order does not matter. Every departure is marked first, so Riga is the one arrival that is never marked.',
  'edge-repeated-departures': 'Lagos departs twice and Dakar arrives three times, but the set stores each name once. Dakar is the only arrival never marked, so the answer is Dakar.',
  'edge-branching-paths': 'Two routes leave Turin and both reach Hilo through different middle cities. Osaka and Rimini both depart, so Hilo is the answer.',
  'edge-longest-chain': 'Twenty roads form one chain from Stop0 to Stop20, the largest input allowed. Stop0 through Stop19 each depart, so the answer is Stop20.',
  'edge-no-destination': 'Turin and Osaka both depart, so no city lacks a departing road. The parser rejects this input because exactly one destination is required, and the solver never runs.',
}

const TEXT = {
  'input-output': 'The input is a JSON array of roads, and each road is a pair of city names. The output is the one city that no road leaves.',
  'destination-meaning': 'A destination is the place a trip ends: roads can arrive there, but none leave it. The question asks for that city by name.',
  'why-departures-first': 'A city that has a road leaving it cannot be the final stop, because the trip keeps going from there. Marking every departure first gives a complete set to check arrivals against.',
  'why-unique-answer': 'The parser accepts only inputs with exactly one city that no road leaves. So the first arrival that is never marked is the only possible answer, and the search can stop there.',
  'why-set-lookup': 'Checking whether a name is in a set takes about constant time, so each arrival is judged in one step. Two passes over the roads cost O(n) in total.',
  'brute-force-scan': 'For each arrival, scan every road to see whether that city departs somewhere. This costs O(n²) time and O(1) extra space, so it is slower but very easy to write and check.',
  'follow-the-chain': 'Find the starting road, then keep following arrivals until no road leaves the current city. Finding the start needs a scan, so the worst case is also O(n²), and it depends on the roads forming one chain.',
  'sort-and-compare': 'Sort the departure names and the arrival names, then walk both lists together to find an arrival missing from the departures. Sorting costs O(n log n), which is slower than the set and gains nothing here.',
  'chosen-set': 'The set method makes one pass to mark departures and one pass to check arrivals, so it runs in O(n) time with O(n) space. It is the simplest method that is clearly fast, and the other approaches only add cost.',
  'walkthrough': 'The walkthrough replays every trace step for this input.',
}

// Authored example roads drawn by the text-led scenes. Each picks the input that shows its idea best.
const TEXT_EXAMPLE = {
  'input-output': 'edge-shuffled-roads',
  'destination-meaning': 'edge-branching-paths',
  'why-departures-first': 'edge-shuffled-roads',
  'why-unique-answer': 'edge-repeated-departures',
  'why-set-lookup': 'edge-branching-paths',
  'brute-force-scan': 'edge-repeated-departures',
  'follow-the-chain': 'edge-shuffled-roads',
  'sort-and-compare': 'edge-repeated-departures',
  'chosen-set': 'edge-branching-paths',
  walkthrough: 'edge-shuffled-roads',
}

// Implementation scenes take their beats from trace frames of one phase each.
const IMPLEMENTATION = {
  'mark-departures': { phase: 'collect', reason: 'Each road tells us its departure city, so that city goes into the set.' },
  'check-arrivals': { phase: 'search', reason: 'Each arrival is checked against the set, and the first one missing from it is the destination.' },
  'report-answer': { phase: 'answer', reason: 'Once a missing arrival is found, the search stops and reports it.' },
}

function edgeBeat(id) {
  const { roads, answer } = edgeExamples[id]
  return { title: id, narration: REQUIREMENT_TEXT[id], example: { name: id, roads, answer } }
}

/** Beats for one guided scene. The run argument is only used by implementation scenes. */
export function getLearningSteps({ scene, run }) {
  const id = scene.id
  if (edgeExamples[id]) return [edgeBeat(id)]
  if (IMPLEMENTATION[id]) {
    const { phase, reason } = IMPLEMENTATION[id]
    const frames = run ? run.frames.filter(frame => frame.phase === phase) : []
    if (!frames.length) return [{ title: scene.title, narration: reason }]
    return frames.map(step => ({ title: scene.title, narration: `${reason} ${step.message}`, step }))
  }
  const exampleId = TEXT_EXAMPLE[id]
  const example = exampleId ? { name: id, roads: edgeExamples[exampleId].roads, answer: edgeExamples[exampleId].answer } : undefined
  return [{ title: scene.title, narration: TEXT[id] ?? scene.title, example }]
}
