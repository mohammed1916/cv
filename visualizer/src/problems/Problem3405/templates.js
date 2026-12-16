import { meta } from './meta';
import { python } from './algorithm';

// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 62, title: 'Unique Paths', relation: 'similar_to', pattern: 'counting with binomial coefficients' },
    { number: 2400, title: 'Number of Ways to Reach a Position After Exactly k Steps', relation: 'similar_to', pattern: 'choose which steps are special' },
  ],
  code: python,
  commonChanges: [
    { name: 'Modulus', text: 'Keep every product under the modulus; (m - 1) powers can use fast exponentiation.' },
    { name: 'Different match count', text: 'Changing k changes the binomial and the number of free-to-differ pairs.' },
    { name: 'Larger n', text: 'For large n, factorials and inverse factorials replace the Pascal table.' },
  ],
  patterns: [
    { name: 'Choose the matches', text: 'Pick which of the n - 1 adjacent pairs match using a binomial coefficient.' },
    { name: 'First element free', text: 'The first element has m choices; each non-matching pair has m - 1 choices.' },
  ],
};
