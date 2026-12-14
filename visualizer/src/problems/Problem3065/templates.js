import { meta } from './meta';
import { python } from './algorithm';

// Template stub for the guided pipeline: this folder's own Python solution. No similar problems are authored yet,
// so the Similar and Compare stages list none.
export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [],
  code: python,
};
