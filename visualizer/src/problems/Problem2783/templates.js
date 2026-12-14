// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Grouped count joined back to flights',
  templateName: 'problem2783-main',
  title: 'Flight Occupancy and Waitlist Analysis',
  similarProblems: [],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count bookings per flight in a grouped query, then combine with the flight capacities, including flights with no bookings.' },
  ],
  patterns: [
    { name: 'Grouped count joined back to flights', text: 'Count bookings per flight in a grouped query, then combine with the flight capacities, including flights with no bookings.' },
  ],
};
