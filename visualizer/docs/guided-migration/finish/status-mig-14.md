# Migration status, chunk 14

folder | migrated | skipped: reason
--- | --- | ---
Problem398 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem399 | migrated (StepModeWorkspace/AlgorithmWorkspace replaced by GuidedProblemWorkspace) | -
Problem400 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem401 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem402 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem403 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem404 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem405 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem406 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem407 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem408 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem409 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem410 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem411 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem412 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem413 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem414 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem415 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem416 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem418 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem419 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem420 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem421 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem422 | migrated (withProblemStory wrapper and storyGuide import removed) | -
Problem423 | migrated (withProblemStory wrapper and storyGuide import removed) | -

Side effect: the one-line edge-case note from storyGuide.json (shown via StoryGuideContext in ProblemNotes) no longer appears for these folders. The guided edge-case stage reads edgeCaseData.json, which these folders already contain. storyGuide.json files are left on disk, unused.
Not run: builds, tests, browser. Eslint on the 25 index.jsx files: no output (clean).
