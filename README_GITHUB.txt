DISCRETELAB — FINAL COMPETITION VERSION
GE 105 · Discrete Structures · BS Artificial Intelligence

FILES
- index.html: complete website structure
- styles.css: responsive styling and selected dark 3D visual theme
- app.js: interactive labs, algorithms, topic content, quiz and timetable logic

GITHUB PAGES UPLOAD
1. Download and extract this ZIP.
2. Open the extracted DiscreteLab_Final folder.
3. Upload index.html, styles.css and app.js directly into the ROOT of your GitHub repository (not inside another nested folder).
4. Commit the changes. In GitHub Pages settings, publish from the repository branch/root if it is not already configured.
5. Open the published site and hard-refresh the page (Ctrl + F5).

FEATURES
- 14 discrete mathematics topic learning map
- Truth tables and logic operations
- Set operations and Venn-style visualization
- Relation property checker
- Graph visualization, BFS, DFS and shortest path
- Binary search tree builder and traversals
- Permutations and combinations calculator
- Binary search trace and bubble-sort visualization
- Mathematical definitions, worked examples and six proof cards: Handshake Lemma, direct proof, induction and contradiction
- Interactive knowledge-check quiz
- Real-world models: admission eligibility, recommendations and networks
- University timetable generator using a teacher-conflict graph, DSATUR-style vertex selection, backtracking graph coloring and room-capacity allocation
- Testing cases and viva preparation
- Responsive layout and animated 3D-inspired hero visual

MATHEMATICAL CORRECTION
The test case A = True, B = False for implication A → B correctly expects False.

IMPORTANT SCOPE NOTE
The timetable is an educational prototype, not a production university scheduling system. Each entered course is scheduled once and needs one period. The conflict graph currently models shared teachers; room capacity is enforced by limiting the number of courses assigned to each time color. Student-group conflicts, room suitability, course duration, unavailable periods and timetable-quality optimization are not currently modeled. Check the 14-topic learning sequence against the official GE 105 outline and your instructor's guidance before submission.

TESTING
JavaScript syntax is checked before delivery. Also test each interactive feature in your browser after uploading, because browser/device behavior and GitHub Pages configuration can differ.


LATEST UI REFINEMENTS
- Improved truth-table contrast for readable values on dark rows.
- Adjusted the animated 3D hero artwork to remain inside its responsive layout.
- Quick concept check now reveals a topic-specific answer when EXPLORE is clicked.
- Sticky header underlines the navigation link for the section currently in view.


COMPETITION REFINEMENTS IN THIS BUILD
- Corrected DFS so vertices are marked visited when popped from the stack; converging paths no longer prematurely alter the traversal order.
- Added validation that every ordered-pair element belongs to the relation's declared set.
- Added a universal-set check when calculating a set complement.
- Reworked the timetable prototype to construct an explicit conflict graph and color it using a DSATUR-style vertex-selection heuristic with backtracking. Each color represents a day/time period; room capacity limits how many non-conflicting courses can share that period.
- Added a generated conflict-graph visualization with course vertices, teacher-conflict edges and time-color assignments.
- Improved the tree layout using in-order horizontal positions so sparse and unbalanced trees are less likely to overlap.
- Added direct proof, mathematical induction and proof-by-contradiction examples.
- Added restrained depth, hover, glow and motion effects plus reduced-motion support.

VERIFICATION NOTE
- `node --check app.js` passes.
- HTML references to the local CSS and JavaScript files were checked.
- Automated browser interaction testing could not be completed in the current execution environment. Before competition submission, test all labs and the timetable in Chrome/Edge, including invalid inputs and mobile widths.
