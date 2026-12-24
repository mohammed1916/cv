# Guided migration status r-08

Format: folder | migrated | already migrated | skipped: reason

Problem1574 | migrated
Problem1576 | migrated
Problem1578 | migrated
Problem1582 | migrated
Problem1584 | migrated
Problem1588 | migrated
Problem1590 | migrated
Problem1592 | migrated
Problem1598 | migrated
Problem1603 | migrated
Problem1605 | migrated
Problem1608 | migrated
Problem1614 | migrated
Problem1615 | migrated
Problem1616 | migrated
Problem1619 | migrated
Problem1624 | migrated
Problem1626 | migrated
Problem1627 | migrated
Problem1629 | migrated
Problem1630 | migrated
Problem1636 | migrated
Problem1637 | migrated
Problem1638 | migrated
Problem1640 | migrated
Problem1641 | migrated
Problem1642 | migrated
Problem1646 | migrated
Problem1647 | migrated
Problem1652 | migrated
Problem1653 | migrated
Problem1656 | migrated

Notes:
- Every migrated index.jsx drops storyguide, getLearningSteps and renderLearningScene, and uses GuidedProblemWorkspace with definition, renderVisual, renderReasoning and an edgeCases block built from edgeCaseData.json (parseable cases only).
- Edge-case notes from storyGuide.json are covered by the edgeCaseData.json cases and by a short "Edge notes" paragraph in renderReasoning.
- LearningScenes.jsx, learningSteps.js (for its example lists) and storyGuide.json stay in each folder and are no longer imported by index.jsx. They were not deleted.
- Shared components and generated data were not touched.
