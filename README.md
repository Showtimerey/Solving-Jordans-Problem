# Solving-Jordans-Problem
## Development Session — December 1, 2026

### Today's Goal
Build and test Version 1 (MVP) of **Solving Jordans Problem** using HTML, CSS, and vanilla JavaScript.

### Client Problem
Jordan struggles to manage her schoolwork and time, making it difficult to decide where to start and consistently finish large and small assignments on time.

### Developer Decisions
- **Choice:** Use a blue-and-white color palette with a difficulty-sorted assignment list (Easy to Hard), a step-by-step problem/photo helper, and a 5-minute progress check-in timer.
- **Reason:** Helps Jordan build momentum by starting with easier tasks, breaks down confusing assignments into clear steps, and keeps her focused with 5-minute check-ins.

### Work Completed
- Set up project files (`index.html`, `style.css`, `script.js`, `README.md`) and HTML boilerplate.
- Built the blue-and-white header and user instructions.
- Built the difficulty-sorted assignment priority list with completion checkboxes.
- Built the step-by-step problem helper with subject checklists and image upload preview.
- Built the 5-minute focus and progress check-in timer (including a 5-second demo test button).

### Features
- [x] Feature 0 — Project Setup & HTML Boilerplate
- [x] Feature 1 — Blue and White Title & Instructions Header
- [x] Feature 2 — Add & Sort Assignments by Difficulty (Easy to Hard)
- [x] Feature 3 — Problem / Photo Submission & Step-by-Step Guide
- [x] Feature 4 — 5-Minute Progress Check-In Timer

### Code Connection
**Concept:** HTML `<body>`, CSS `border-radius`, JavaScript arrays with `.sort()`, conditionals, and `setInterval()`.

**What it does:** Structures visible page elements, styles rounded cards in blue and white, sorts assignments automatically from easiest to hardest, and runs a second-by-second countdown timer.

**My understanding:** The `<body>` tag holds everything visible on the webpage, while JavaScript functions update the page when buttons are clicked.

### Testing
**What I tested:** Tested Live Preview across all four features—adding assignments in mixed difficulty order, previewing/submitting problems, and running the 5-second demo timer check-in.

**Result:** All MVP features worked as expected in Live Preview.

### Debugging
**Problem:** Initial blank page during Feature 0 setup; updated color palette from coral/green to blue and white in Feature 1.

**What I tried:** Verified the browser tab title during setup and replaced the CSS color values with blue and white shades.

**Status:** Resolved.

### AI Assistance
App Development Coach helped plan the MVP, structured the feature-by-feature build, provided commented HTML/CSS/JavaScript code, and guided testing and code checks.

### Next Session
Deploy the application to GitHub Pages, verify the live site, and optionally add `localStorage` so Jordan's assignments stay saved after refreshing the page.