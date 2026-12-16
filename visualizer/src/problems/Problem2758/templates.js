// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// The template is a calendar step: add one day and roll the month and year over when the day runs out.

const SIMILAR = [
  { number: 1154, title: 'Day of the Year', relation: 'similar_to', pattern: 'walk the calendar with month lengths' },
  { number: 1360, title: 'Number of Days Between Two Dates', relation: 'similar_to', pattern: 'calendar arithmetic with month lengths' },
];

const CODE = `def next_day(date):
    year, month, day = (int(p) for p in date.split("-"))
    leap = year % 4 == 0 and (year % 100 != 0 or year % 400 == 0)
    days = [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]
    day += 1
    if day > days[month - 1]:
        day = 1
        month += 1
    return f"{year:04d}-{month:02d}-{day:02d}"
`;

export const template = {
  category: 'Date',
  pattern: 'Calendar step',
  templateName: 'calendar-add-one-day',
  title: 'Next day',
  similarProblems: SIMILAR,
  code: CODE,
  commonChanges: [
    { name: 'Step size', text: 'Add more than one day by looping the same roll-over.' },
    { name: 'Year end', text: 'Handle December by carrying into the next year.' },
  ],
  patterns: [
    { name: 'Roll over', text: 'A day past the month end resets to one and moves the month.' },
    { name: 'Leap rule', text: 'February length follows the leap-year rule.' },
  ],
};
