// Scene-to-frame mapping for the guided story. Kept free of JSX so the node test can import it directly.

// Fixed teaching inputs for the edge-case scenes. They are authored here, not copied from any problem statement.
export const edgeExamples = {
  thresholdZero: { n: 5, threshold: 0, queries: [[2, 5], [1, 4]] },
  thresholdN: { n: 7, threshold: 7, queries: [[3, 6], [4, 4]] },
  equalDivisor: { n: 8, threshold: 2, queries: [[2, 4], [4, 8]] },
  sameCity: { n: 4, threshold: 1, queries: [[3, 3], [1, 2]] },
  chainThroughCity: { n: 12, threshold: 2, queries: [[3, 4], [5, 11]] },
  largeDivisor: { n: 9, threshold: 3, queries: [[4, 8], [6, 9]] },
  singleCity: { n: 1, threshold: 0, queries: [[1, 1]] },
  repeatLink: { n: 12, threshold: 1, queries: [[9, 10], [5, 7]] },
}

// Expected answers for each edge example, checked by the node test against the gcd oracle.
export const edgeAnswers = {
  thresholdZero: [true, true],
  thresholdN: [false, true],
  equalDivisor: [false, true],
  sameCity: [true, false],
  chainThroughCity: [true, false],
  largeDivisor: [true, false],
  singleCity: [true],
  repeatLink: [true, false],
}

// Edge scene id -> the edge example it shows.
export const EDGE_SCENES = {
  'edge-threshold-zero': 'thresholdZero',
  'edge-threshold-n': 'thresholdN',
  'edge-equal-divisor': 'equalDivisor',
  'edge-same-city': 'sameCity',
  'edge-chain-through-city': 'chainThroughCity',
  'edge-large-divisor': 'largeDivisor',
  'edge-single-city': 'singleCity',
  'edge-repeat-link': 'repeatLink',
}

// Implementation scenes map to the trace frame phases produced by buildTrace.
const FRAME_PHASES = {
  'start-roots': ['setup'],
  'link-multiples': ['link'],
  'check-pairs': ['query'],
}

const IMPLEMENTATION_LEAD = {
  'start-roots': 'Every city begins alone, so each city is its own root.',
  'link-multiples': 'Each divisor above the threshold joins the multiples it divides.',
  'check-pairs': 'Each query compares two roots and answers yes when they match.',
}

const TEXT = {
  'input-output': 'The input gives n cities numbered one to n, a threshold, and a list of queries. Each query is a pair of cities. The answer is one true or false value per query, in the same order.',
  'pair-question': 'A query asks whether two cities end up in the same group. Groups form because cities that share a divisor above the threshold are linked. Each answer is yes or no for its own pair.',
  'rule-shared-divisor': 'Two cities are connected when they share a common divisor greater than the threshold, directly or through other cities. A common divisor that is not above the threshold never links them. Every query is answered after all links are made.',
  'edge-threshold-zero': 'Threshold zero lets every divisor count, starting from one. Divisor one has every city as a multiple, so one hub joins the whole list into one group. Every query therefore answers yes.',
  'edge-threshold-n': 'When the threshold equals n, no divisor is above it, so the link loop never adds a join. Every city stays in its own group. Only a query that pairs a city with itself can answer yes.',
  'edge-equal-divisor': 'A shared divisor must be strictly greater than the threshold. Cities two and four share divisor two, which equals the threshold, so they are not linked. Cities four and eight share divisor four, which qualifies, so they are linked.',
  'edge-same-city': 'Cities one and two share only divisor one, which does not exceed the threshold of one, so they stay apart. A query that pairs a city with itself always answers yes, because it is in its own group. The root comparison handles both cases without a special rule.',
  'edge-chain-through-city': 'Cities three and four share no divisor above two, yet they can still be connected. Divisor three links three, six, nine and twelve, and divisor four links four, eight and twelve. Both hubs contain twelve, so they merge into one group.',
  'edge-large-divisor': 'Divisors above half of n, here five through nine, have no multiple inside the range, so their steps link nothing. Divisor four still links four and eight. Pairs depend only on the divisors that have at least one multiple.',
  'edge-single-city': 'With one city there are no pairs to link, so the loops never add a join. The only query pairs the city with itself, which answers yes. This is the smallest allowed input.',
  'edge-repeat-link': 'Twelve is a multiple of two, three, four and six, so several divisors reach it. Once a city already shares a root with the divisor being processed, the join finds nothing to merge. Repeated links are harmless because only groups with different roots are merged.',
  'multiples-hub': 'A divisor above the threshold acts as a hub, and every multiple of that divisor is linked to it. Two cities that share the divisor are both multiples of it, so they reach each other through the hub. The trace joins each multiple to its divisor in turn.',
  'root-labels': 'Each city carries a group label called its root. Joining two groups means pointing one root at the other. Two cities are in the same group exactly when their roots match.',
  'shared-factor-reach': 'Two cities can be connected even when they have no direct common divisor above the threshold. A chain of hubs still joins them, because a city can belong to more than one hub. The union operation carries that connection across every link in the chain.',
  'pairwise-gcd': 'Test every pair of cities with a gcd check, and merge the pair when the gcd is above the threshold. The idea is simple and correct. Its cost grows with the square of n, which becomes slow for large inputs.',
  'explicit-graph-bfs': 'Build an explicit graph with an edge for every qualifying pair, then answer each query with a search. Storing every edge can need far more memory than the groups themselves. Each query also repeats the search work.',
  'query-by-query-search': 'For each query, search outward from one city and step only through qualifying pairs. This avoids building groups at all. It repeats the same walks for every query, so it is slow when many queries share cities.',
  'chosen-divisor-multiples': 'The divisor-multiples method is chosen. Each hub is joined to its multiples, which costs about n log n joins, and each query then needs only two root lookups. Every shared divisor is covered, so no qualifying pair can be missed.',
}

// Frames for the implementation scenes; a text beat otherwise.
export function getLearningSteps({ scene, run }) {
  const phases = FRAME_PHASES[scene.id]
  if (phases) {
    if (!run) return []
    const lead = IMPLEMENTATION_LEAD[scene.id]
    const steps = run.frames.filter(frame => phases.includes(frame.phase))
    if (steps.length) return steps.map(step => ({ title: scene.title, narration: `${lead} ${step.message}`, step }))
    return [{ title: scene.title, narration: `${lead} No divisor is above the threshold here, so no link is made. The answer depends only on whether each city is its own root.` }]
  }
  return [{ title: scene.title, narration: TEXT[scene.id] ?? scene.title }]
}
