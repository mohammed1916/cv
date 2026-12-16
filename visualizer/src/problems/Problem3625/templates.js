import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 3623, title: 'Count Number of Trapezoids I', relation: 'similar_to', pattern: 'same count with horizontal sides' },
    { number: 149, title: 'Max Points on a Line', relation: 'similar_to', pattern: 'group by slope' },
  ],
  code: python,
  commonChanges: [
    { name: 'Parallelograms', text: 'A parallelogram has two parallel pairs and would be counted twice.' },
    { name: 'Slope key', text: 'Group edges by reduced slope.' },
    { name: 'Collinear', text: 'Exclude pairs on the same line.' },
  ],
  patterns: [
    { name: 'Group by slope', text: 'Group all point pairs by slope.' },
    { name: 'Correct overcount', text: 'Subtract parallelograms counted twice.' },
  ],
};
