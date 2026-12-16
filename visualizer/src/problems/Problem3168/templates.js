// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the running occupancy: track how many people are inside, and record the peak.

const SIMILAR = [
  { number: 253, title: 'Meeting Rooms II', relation: 'similar_to', pattern: 'sweep arrival and departure events to find the peak' },
];

const CODE = `def min_chairs(events):
    occupied = 0
    best = 0
    for e in events:
        if e == "enter":
            occupied += 1
            best = max(best, occupied)     # chairs needed is the peak occupancy
        else:
            occupied -= 1
    return best
`;

export const template = {
  category: 'Simulation',
  pattern: 'Running count with a peak',
  templateName: 'running-count-peak',
  title: 'Minimum number of chairs in a waiting room',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Event names', text: 'Change the event labels to the ones in the statement.' },
    { name: 'Starting count', text: 'Start the running count from a non-zero value when people are already inside.' },
  ],
  patterns: [
    { name: 'Peak of a running total', text: 'The chairs needed equals the highest count reached.' },
    { name: 'One pass', text: 'Events are processed once in order.' },
  ],
};
