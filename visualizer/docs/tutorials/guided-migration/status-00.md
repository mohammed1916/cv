# Guided migration status, agent 00 (batch-00, 204 folders)

Format: folder | migrated | skipped (reason) | blocked (reason)
Rule used: index.jsx moves to createProblemPage with a templates.js exporting `template` (original Similar/Changes/Patterns text, no LeetCode statement text). Folders with a bespoke StepModeWorkspace story (storyGuide.json + LearningScenes/learningSteps) are skipped: GuidedProblemWorkspace cannot run those custom scenes, so migrating would drop them.

Problem1453 | migrated | - | -
Problem1473 | migrated | - | - (example 'Example 2' labels kept from earlier; review input provenance)
Problem1533 | migrated | - | -
Problem1553 | migrated | - | - (replaced the two LeetCode-style example inputs n=10, n=6 with authored n=7, n=12)

Pending (not yet reviewed in this pass):
Problem1573 | migrated | - | - (example 'Example 1' 10101 replaced with authored 1001001)
Problem1613 | migrated | - | - (SQL problem; the 'Sample' example is kept and needs a provenance check against the statement)
Problem1633 | migrated | - | - (SQL problem; the 'Sample' example is kept and needs a provenance check against the statement)
Problem1713 | migrated | - | - (template is LIS-on-positions; examples unchanged, provenance to check)
Problem1733 | migrated | - | -
Problem1853 | migrated | - | - (SQL; 'sample' note mentions 2000-02-29, provenance to check)
Problem1933 | migrated | - | -
BinarySearchBasics | - | skipped (shared family story wrapper; no bespoke renderVisual to move) | -
Problem9 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem29 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem49 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem69 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem89 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem109 | - | - | pending (not yet classified: )
Problem130 | - | - | pending (not yet classified: )
Problem150 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem170 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem190 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem211 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem232 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem252 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem272 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem292 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem312 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem332 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem352 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem372 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem392 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem412 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem433 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem453 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem473 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem493 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem513 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem533 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem553 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem573 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem593 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem613 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem633 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem653 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem673 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem693 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem713 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem733 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/MatrixGrid' )
Problem753 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem773 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem793 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem813 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem833 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem853 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem873 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem893 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem913 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/AlgorithmStatePrimitives' )
Problem933 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem953 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem973 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './algorithm' )
Problem993 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/BinaryTreeLane' )
Problem1013 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1033 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1053 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1073 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1093 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1113 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './TableView' )
Problem1133 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/RecordStateTable' )
Problem1153 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './LetterMapView' )
Problem1173 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './TableView' )
Problem1193 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './TableView' )
Problem1213 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './algorithm' )
Problem1233 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' )
Problem1253 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1273 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './TreeDeleteView' )
Problem1293 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/GraphTraversalView' )
Problem1313 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1333 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1353 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/IndexedSequence' )
Problem1373 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from '../../components/shared/BinaryTreeLane' )
Problem1393 | - | - | pending (not yet classified: from '../../components/shared/StepModeWorkspace' from './algorithm' )
Problem1413 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1433 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1493 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1513 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1593 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem1653 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1673 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1693 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1753 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1773 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1793 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1813 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1833 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1873 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1893 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1913 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1953 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1973 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem1993 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2013 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2033 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2053 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2073 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2093 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2113 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2133 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2153 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2173 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2193 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2213 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2233 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2253 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2273 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2293 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2313 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2333 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem2353 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2373 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2393 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2413 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2433 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2453 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2473 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2493 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2513 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2533 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2553 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2573 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2593 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2613 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2633 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2653 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2673 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2693 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2713 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2733 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2753 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2773 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2793 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2813 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2833 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2853 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2873 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2893 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2913 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2933 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2953 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2973 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem2993 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3013 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3033 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3053 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3073 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3093 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3113 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3133 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3153 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3173 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3193 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3213 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3233 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3253 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3273 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3293 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3313 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3333 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3353 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3373 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3393 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3413 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3433 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3453 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3473 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3493 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3513 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3533 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3553 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3573 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3593 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3613 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3633 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3653 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3674 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3694 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3714 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3735 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3755 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3775 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3795 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3815 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3835 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3855 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3875 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3895 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem3915 | - | skipped (StepMode story with storyGuide.json; custom learning scenes would be lost in GuidedProblemWorkspace) | -
Problem3935 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3955 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem3975 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem4005 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem4025 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem4045 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
Problem4065 | - | - | pending (AlgorithmWorkspace: convert with xform.py, then write templates.js)
