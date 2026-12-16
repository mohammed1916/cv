// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is the movement simulation: travel to each request in order and add the travel time.

const SIMILAR = [
  { number: 1094, title: 'Car Pooling', relation: 'similar_to', pattern: 'process events in order and track a position' },
  { number: 1229, title: 'Meeting Scheduler', relation: 'similar_to', pattern: 'process ordered times with a running clock' },
];

const CODE = `def elevator_requests_one(n, requests):
    floor = 0
    time = 0
    for target in requests:
        time += abs(target - floor)
        floor = target
    return time
`;

export const template = {
  category: 'Simulation',
  pattern: 'Move to each request in order',
  templateName: 'ordered-travel-sim',
  title: 'Elevator requests',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Speed', text: 'Multiply the distance by the time per floor.' },
    { name: 'Order', text: 'Pick the next request by a rule instead of input order.' },
    { name: 'Stops', text: 'Add a fixed time for each stop.' },
  ],
  patterns: [
    { name: 'Running position', text: 'Keep the current floor as the simulation moves.' },
    { name: 'Distance sum', text: 'Each move adds the distance travelled.' },
    { name: 'Order matters', text: 'Requests are handled in the order given.' },
  ],
};
