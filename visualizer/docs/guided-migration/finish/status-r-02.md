# Guided migration status r-02

folder | status
--- | ---
Problem149 | migrated
Problem150 | migrated
Problem151 | migrated
Problem152 | migrated
Problem153 | migrated
Problem154 | migrated
Problem155 | migrated
Problem156 | migrated
Problem157 | migrated
Problem158 | migrated
Problem159 | migrated
Problem160 | migrated
Problem161 | migrated
Problem162 | migrated
Problem163 | migrated
Problem164 | migrated
Problem165 | migrated
Problem207 | migrated
Problem210 | migrated
Problem261 | migrated
Problem286 | migrated
Problem381 | migrated
Problem426 | migrated
Problem427 | migrated
Problem527 | migrated
Problem528 | migrated
Problem529 | migrated
Problem531 | migrated
Problem532 | migrated
Problem533 | migrated
Problem534 | migrated
Problem535 | migrated
Problem537 | migrated
Problem539 | migrated
Problem167 | skipped: index.jsx only re-exports Problem167/TwoSumIIVisualizer.jsx, the dedicated view, which is outside the index.jsx edit scope

Notes: no folder was already migrated. Folders 381, 426, 427, 534 used SequenceGuidedWorkspace and now follow the 2101 pattern (renderSequenceVisual). Folders 149-165 and 527-539 had legacy StoryGuide wrappers removed; edgeCaseData.json drives edgeCases; renderReasoning carries paraphrased narration. LearningScenes.jsx files in 149, 207, 210, 261, 286 are now unused and were left in place.
