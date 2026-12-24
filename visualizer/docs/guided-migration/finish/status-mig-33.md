# Guided migration finish, chunk 33

folder | migrated | skipped: reason
--- | --- | ---
Problem2101 | migrated | -
Problem2125 | migrated | -
Problem2137 | migrated | -
Problem2218 | migrated | -
Problem2220 | migrated | -
Problem2221 | migrated | -
Problem2222 | migrated | -
Problem2223 | migrated | -
Problem2224 | migrated | -
Problem2225 | migrated | -
Problem2226 | migrated | -
Problem2227 | migrated | -
Problem2229 | migrated | -
Problem2235 | migrated | -
Problem2393 | migrated | -
Problem2401 | migrated | -
Problem2414 | migrated | -
Problem2447 | migrated | -
Problem2454 | migrated | -
Problem2461 | migrated | -
Problem2492 | migrated | -
Problem3894 | migrated | -
Problem3895 | migrated | -
Problem3896 | migrated | -
Problem3899 | migrated | -

Notes: family folders (2101, 2137, 2218-2227) now call GuidedProblemWorkspace with renderSequenceVisual, the same visual SequenceGuidedWorkspace used. Algorithm-workspace folders swap AlgorithmWorkspace for GuidedProblemWorkspace and drop storyguide/getLearningSteps/renderLearningScene. withProblemStory folders (3894-3899) export the component directly. storyGuide.json and LearningScenes.jsx files are left on disk, unused by these index files. The LearningScenes narration is not separately ported; the stage's per-frame messages and renderReasoning text carry it. Not browser-verified.
