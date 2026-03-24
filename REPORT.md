# To-Do List Lab Report

## What I changed
- Replaced the starter demo page with the assignment's to-do list layout in `index.html`.
- Updated `dist/style.css` to match the reference image with a compact header, inline task entry row, and right-aligned done buttons.
- Rebuilt `dist/script.js` around the required functions: `domLoaded()`, `addBtnClick()`, `addTask()`, and `removeTask()`.
- Added the three starter tasks from the screenshot so the page matches the expected initial state.
- Implemented task entry improvements: Enter key support, clearing the textbox after a successful add, restoring focus, and blocking empty or whitespace-only tasks.
- Implemented task removal so clicking any done button removes that task immediately.

## Automated tests added
- Added `tests/todo.test.js` using Vitest and jsdom.
- Added coverage for the initial page rendering, Add button behavior, Enter key behavior, focus reset, empty-task prevention, task removal, and repeated add/remove actions.

## Test results
- Command run: `npm test`
- Result: 1 test file passed
- Result: 7 tests passed

## Notes
- The Express server setup in `server.js` was left unchanged.
- `npm install` reported existing dependency vulnerabilities from the package ecosystem, but they did not block the lab functionality or test execution.
