# LEXICON CINEMA — 16:9 Responsive Cinematic Grammar Game

A cinematic, accessible, 16:9 responsive HTML, CSS, and JavaScript English Grammar Quiz Game.

## Features
- **Cinematic 16:9 Stage:** Responsive widescreen layout that adapts cleanly to desktop, tablet, and mobile screens.
- **Instant Feedback + Second Chance:**
  - Selecting the **correct** option launches a cinematic **CORRECT!** pop-up modal with an explanation and awards **+10 marks** (1st try) or **+5 marks** (2nd chance).
  - Selecting a **wrong** option disables that choice and gives you **1 Second Chance** to pick the right answer.
- **Hint Button (`H`):** Reveals a grammar clue for the current question.
- **Show Correct Answer Button (`A`):** Highlights the correct option and explains the grammar rule.
- **Live Total Marks HUD & Final Scorecard:** Tracks total marks out of 100 in real time and displays a breakdown at the end.
- **Accessibility & Cursor Handling:**
  - Full keyboard navigation (`1–4`, Arrow keys, `Tab`, `H`, `A`, `Enter`, `Escape`).
  - ARIA live regions for screen readers and high-contrast focus outlines.
  - Custom glowing cinematic cursor with a toggle button (`C`) and automatic fallback on touch devices.
- **Built-in Sound Effects:** Synthesized via Web Audio API with a mute toggle (`M`) — works 100% offline.

## How to Run
1. Extract the ZIP folder.
2. Open `index.html` in any modern web browser (Chrome, Edge, Firefox, Safari).
3. Play! To add or edit questions, open `script.js` and modify the `QUESTIONS` array at the top of the file.
