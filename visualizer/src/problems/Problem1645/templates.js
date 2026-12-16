// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.
// Method: Monthly counts for drivers.
import { python } from './algorithm';

export const template = {
  category: 'Database',
  pattern: 'Monthly counts for drivers',
  templateName: 'hopper-company-queries-ii',
  title: 'Hopper Company Queries II',
  similarProblems: [
    { number: 1635, title: 'Hopper Company Queries I', relation: 'similar_to', pattern: 'monthly counts of drivers and rides' },
    { number: 1651, title: 'Hopper Company Queries III', relation: 'similar_to', pattern: 'monthly statistics over a calendar of twelve months' },
  ],
  code: python,
  commonChanges: [
    { name: 'Another year', text: 'Change the year filter and the month list.' },
    { name: 'Percentage', text: 'Divide the distinct count by the total to get a rate.' },
    { name: 'Missing months', text: 'Join a table of months so empty months show zero.' },
  ],
  patterns: [
    { name: 'Month table', text: 'Generate all twelve months so months with no data still appear.' },
    { name: 'Distinct drivers', text: 'A driver with several rides counts once.' },
    { name: 'Active versus joined', text: 'Compare joined drivers with those who had an accepted ride that month.' },
  ],
};
