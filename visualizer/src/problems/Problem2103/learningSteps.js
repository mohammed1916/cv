// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Authored teaching inputs for the edge-case scenes. None is taken from a problem statement.
export const edgeExamples = {
  single: 'R0',
  repeated: 'R3R3R3',
  anyOrder: 'G4B4R4',
  boundary: 'R0G0B0R9G9B9',
  apart: 'R5G5R6B6G7',
  mixed: 'R1G1B1R2G2B2R3G3',
}

// Which authored input each edge-case scene shows. Two scenes share 'apart' on purpose: it has a rod with two colours.
export const EDGE_EXAMPLE = {
  'edge-single-ring': 'single',
  'edge-repeated-colour': 'repeated',
  'edge-any-order': 'anyOrder',
  'edge-boundary-rods': 'boundary',
  'edge-colours-apart': 'apart',
  'edge-two-colours-one-rod': 'apart',
  'edge-full-and-partial': 'mixed',
}

// Colour set of each rod 0 to 9, as sorted letters (e.g. 'BGR'). Mirrors the trace without running it.
export function rodSets(rings) {
  const rods = Array.from({ length: 10 }, () => new Set())
  for (let i = 0; i < rings.length; i += 2) rods[Number(rings[i + 1])].add(rings[i])
  return rods.map(set => [...set].sort().join(''))
}

// Why each trace phase happens, spoken before the frame's own message.
const PHASE_WHY = {
  start: 'Every rod begins empty, so no colour has been seen yet.',
  place: 'A ring adds its colour to the set of the rod it sits on, and a repeat leaves that set unchanged.',
  count: 'A rod is full only when its set holds all three colours, so each set is checked for size three.',
  done: 'The answer is the number of full rods, and nothing else is returned.',
}

const IMPLEMENTATION_PHASE = {
  'init-rods': 'start',
  'place-rings': 'place',
  'count-full-rods': 'count',
  'return-answer': 'done',
}

const TEXT = {
  'input-output': 'The input is a string of colour and rod pairs, read two characters at a time. Each pair is one ring: a colour letter R, G or B, then a rod digit from 0 to 9. The output is the number of rods that carry all three colours.',
  'expected-answer': 'For the current input, the answer is the count of rods whose colour set has all three colours. The rods below show those sets, so the answer can be read directly from them.',
  'colour-rule': 'A rod counts only when it holds red, green and blue at least once each. Extra rings of a colour already on the rod change nothing, and the order of the rings does not matter.',
  'edge-single-ring': 'A single ring leaves its rod with one colour, and one colour is never all three. The example R0 has only red on rod 0, so the answer is 0.',
  'edge-repeated-colour': 'Three rings of the same colour on one rod still give that rod only one colour. Repeats add no new colour, so the example R3R3R3 has answer 0.',
  'edge-any-order': 'All three colours on one rod count, whatever order they were placed in. The example G4B4R4 puts green, blue and red on rod 4, so the answer is 1.',
  'edge-boundary-rods': 'Rod numbers run from 0 to 9, so both ends of the range must be counted. Rods 0 and 9 each hold all three colours in this example, so the answer is 2.',
  'edge-colours-apart': 'Colours spread over different rods never complete one rod. In R5G5R6B6G7, rod 5 has red and green, rod 6 has red and blue, and rod 7 has green, so the answer is 0.',
  'edge-two-colours-one-rod': 'A rod with only two colours is still incomplete, even when another rod is full. Rod 5 in R5G5R6B6G7 holds red and green but never blue, so it does not count.',
  'edge-full-and-partial': 'Full rods are counted and partial rods are ignored in the same pass. In R1G1B1R2G2B2R3G3, rods 1 and 2 are full and rod 3 has only green, so the answer is 2.',
  'edge-empty': 'An empty string has no ring, so there is no rod to count. The input check rejects it before any step runs, and the visualizer asks for at least one colour and rod pair.',
  'set-per-rod': 'Each rod only needs to remember which colours it has, not every ring on it. A set of at most three colours holds everything the answer depends on.',
  'repeats-do-nothing': 'Adding a colour that is already in a rod’s set changes nothing. A long run of rings therefore reduces to at most three facts per rod.',
  'full-check': 'Once every ring is placed, a rod counts when its set has size three. That check is one size comparison per rod.',
  'rescan-per-rod': 'For each rod, scan the whole string for its colours. This is correct, but every rod rereads every ring, so the work grows with rods times rings.',
  'three-bit-mask': 'Store one presence bit per colour for each rod, and a rod is full when its mask is seven. It uses little space and gives the same answer, but reading the bits needs extra operations.',
  'colour-set-per-rod': 'Keep a set per rod, add each colour while reading the string once, then count the sets of size three. This is one pass over the rings plus ten size checks.',
  'chosen-strategy': 'Use one pass that fills a set per rod, then count the full sets. The bit mask would work too, but the set version is clearer and has the same O(n) time.',
  'init-rods': 'Start with ten empty rods, numbered 0 to 9. Nothing has been placed yet, so every rod’s colour set is empty.',
  'place-rings': 'Read each pair in order and add its colour to the rod it names. The rod’s set grows only when the colour is new to that rod.',
  'count-full-rods': 'Look at every rod’s set and keep the ones with three colours. Those rods are the full rods that the answer counts.',
  'return-answer': 'Return the number of full rods. This value is the answer to the problem for this input.',
}

// Requirement scenes always yield their authored text; implementation scenes draw one beat per trace frame.
export function getLearningSteps({ scene, run }) {
  const phase = IMPLEMENTATION_PHASE[scene.id]
  if (phase) {
    const steps = run ? run.frames.filter(frame => frame.kind === phase || frame.phase === phase) : []
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${PHASE_WHY[phase]} ${step.message}`, step }))
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
