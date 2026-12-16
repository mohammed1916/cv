// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Similar problems are not authored yet for this entry; the Template stage shows this problem's own solution.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Grouped count joined back to flights',
  templateName: 'problem2783-main',
  title: 'Flight Occupancy and Waitlist Analysis',
  similarProblems: [
    { number: 1280, title: 'Students and Examinations', relation: 'similar_to', pattern: 'grouped counts joined back so rows with zero still appear' },
    { number: 1158, title: 'Market Analysis I', relation: 'similar_to', pattern: 'left join and count per group, keeping empty groups' },
  ],
  code: python,
  commonChanges: [
    { name: 'Main approach', text: 'Count bookings per flight in a grouped query, then combine with the flight capacities, including flights with no bookings.' },
    { name: 'Waitlist ordering', text: 'To list who is waitlisted rather than how many, rank bookings per flight by time and mark those beyond capacity.' },
  ],
  patterns: [
    { name: 'Grouped count joined back to flights', text: 'Count bookings per flight in a grouped query, then combine with the flight capacities, including flights with no bookings.' },
  ],
};
