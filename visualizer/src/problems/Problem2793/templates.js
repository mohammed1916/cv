// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Number each flight’s bookings in time order and label the first seats as confirmed.

const SIMILAR = [
  { number: 262, title: 'Trips and Users', relation: 'similar_to', pattern: 'filter and aggregate by a status' },
  { number: 1341, title: 'Movie Rating', relation: 'similar_to', pattern: 'ordered rows with a window' },
  { number: 185, title: 'Department Top Three Salaries', relation: 'similar_to', pattern: 'ranking inside each group' },
];

const CODE = `SELECT flight_id, booking_id,
  CASE WHEN ROW_NUMBER() OVER (PARTITION BY flight_id ORDER BY booked_at) <= capacity
       THEN 'confirmed' ELSE 'waitlisted' END AS status
FROM Bookings
ORDER BY flight_id, booking_id
`;

export const template = {
  category: 'Database',
  pattern: 'Number bookings per flight, label the first seats',
  templateName: 'ordered-seat-status',
  title: 'Status of Flight Tickets',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Capacity', text: 'The seat count decides which rows are confirmed.' },
    { name: 'Ties', text: 'Break equal booking times with an id.' },
    { name: 'Empty flight', text: 'A flight with no bookings has no rows.' },
  ],
  patterns: [
    { name: 'Window numbering', text: 'Number rows inside each flight in time order.' },
    { name: 'First seats', text: 'The first rows up to capacity are confirmed.' },
    { name: 'Stable order', text: 'Break ties with an id so results compare cleanly.' },
  ],
};
