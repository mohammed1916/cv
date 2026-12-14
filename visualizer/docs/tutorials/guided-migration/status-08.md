# Batch 08 status (agent 08 of 20) - checkpoint, context nearly full
Verified by reading only (no build, test, dev server or browser). Shared files untouched. Nothing committed. Example inputs and LeetCode-free wording not audited for the migrated folders.
folder | migrated | skipped (reason) | blocked (reason)
MatrixIterationBasics | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem37 | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem57 | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem97 | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem198 | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem300 | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem621 | migrated: index.jsx uses createProblemPage (storyGuide kept via withProblemStory); existing templates.js reused, or added for MatrixIterationBasics | - | -
Problem17 | - | skipped: bespoke LearningScenes, getLearningSteps and storyGuide would be lost | -
Problem77 | - | - | not reached: stepmode wiring; index does not import its LearningScenes.jsx; needs an original templates.js first
Problem138 | - | skipped: custom CopyRandomStory and examplesRegistry wiring | -
Problem981 | - | not reached: IndexedSequence stepmode wiring is migratable; needs a templates.js (none yet) | -
Problem601, 701, 861, 881, 901, 921, 941, 1781, 1821, 1861, 1881, 1901, 2061, 2081, 2101, 2221, 3903 | - | not reached: Story-family wiring, no templates.js (SQL/collection stories need a database-style template) | -
Other not reached: all remaining folders in batch-08 (about 85), which have no templates.js and need an original template before migration. Classification: 42 folders import LearningScenes/getLearningSteps/families and need skip review; 62 use StepModeWorkspace; 99 use other wiring. | - | NOT REACHED: checkpoint, resume from the list in batch-08.txt
