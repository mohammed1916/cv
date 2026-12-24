# Guided migration status, chunk 05

Each folder's `index.jsx` drops the `withProblemStory` wrapper and the `storyGuide.json` import, and keeps `GuidedProblemWorkspace` with the same definition and `renderVisual`. `storyGuide.json` files are left on disk, unused by these folders.

Problem166 | migrated | -
Problem167 | migrated | - (already on GuidedProblemWorkspace via TwoSumIIVisualizer; no change)
Problem168 | migrated | -
Problem170 | migrated | -
Problem171 | migrated | -
Problem172 | migrated | -
Problem173 | migrated | -
Problem174 | migrated | -
Problem175 | migrated | -
Problem176 | migrated | -
Problem177 | migrated | -
Problem178 | migrated | -
Problem179 | migrated | -
Problem180 | migrated | -
Problem181 | migrated | -
Problem182 | migrated | -
Problem183 | migrated | -
Problem184 | migrated | -
Problem185 | migrated | -
Problem186 | migrated | -
Problem187 | migrated | -
Problem188 | migrated | -
Problem189 | migrated | -
Problem190 | migrated | -
Problem191 | migrated | -

Known side effect: the one-line edge-case note in each folder's `storyGuide.json` (shown in the Problem notes panel through `StoryGuideContext`) no longer appears for these 24 folders. The guided edge-case stage reads `edgeCaseData.json` instead, which these folders already contain; the folders were not otherwise changed to add it.
