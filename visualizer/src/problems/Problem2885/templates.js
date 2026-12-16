import { meta } from './meta';
import { python } from './algorithm';

// Template for the guided pipeline's Similar, Template, Changes and Patterns stages.

export const template = {
  category: meta.tags?.[0] ?? 'General',
  pattern: meta.description,
  templateName: meta.slug,
  title: meta.title,
  similarProblems: [
    { number: 2884, title: "Modify Columns", relation: "similar_to", pattern: "pandas column change" },
    { number: 2886, title: "Change Data Type", relation: "similar_to", pattern: "pandas column cleaning" },
    { number: 2881, title: "Create a New Column", relation: "similar_to", pattern: "pandas column creation" },
  ],
  code: python,
  commonChanges: [
    { name: "Partial rename", text: "Pass a dict to rename only some columns and leave the others unchanged." },
    { name: "Bulk rename", text: "Assign a new list to df.columns, or apply a function, to rename all at once." },
  ],
  patterns: [
    { name: "Mapping by old name", text: "Each old name maps to one new name; order does not matter in the mapping." },
    { name: "Data untouched", text: "Renaming changes labels only, so row values and order are unchanged." },
  ],
};
