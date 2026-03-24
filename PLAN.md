# To-Do List Lab Implementation Plan

## Summary
Replace the starter “hello/joke” demo with the assignment’s to-do list app and match the provided screenshot closely: title, “New task” label, textbox, Add button, and an ordered list with the three sample tasks. Keep the existing Express static-server setup, but update the page and browser script so the app supports adding tasks, Enter-key submission, empty-task prevention, and removing tasks with the `✖` button.

## Key Changes
- Update `index.html` to the to-do layout only, removing the old demo buttons/link/image/joke area.
- Update `dist/style.css` to approximate the screenshot’s spacing, font sizing, inline form row, ordered list layout, and right-aligned `done-btn` styling.
- Replace `dist/script.js` with the required assignment functions:
  - `domLoaded()` wires the Add button click handler and textbox `keyup` handler.
  - `addBtnClick()` reads the textbox value, prevents empty submissions, calls `addTask()`, clears the textbox, and restores focus.
  - `addTask(taskText)` creates an `<li>`, sets its `innerHTML` to `<span class="task-text">NEW TASK</span><button class="done-btn">&#10006;</button>`, appends it to the `<ol>`, then binds `removeTask()` to the newly added done button.
  - `removeTask(event)` removes the clicked button’s parent `<li>` from the `<ol>`.
- Seed the initial ordered list in the HTML with the three tasks shown in the image so the page matches the screenshot on first load.
- Add automated DOM tests with Vitest + jsdom and wire a `npm test` script in `package.json`.
- Add a short Markdown report file summarizing the implementation, the test suite, and the final test results.

## Public Interfaces / Behavior Contracts
- HTML IDs/classes used by the app should be stable and testable:
  - textbox input ID for task entry
  - Add button ID
  - ordered list element
  - `task-text` span class
  - `done-btn` button class
- JavaScript exposes the assignment-required function names: `domLoaded`, `addBtnClick`, `addTask`, and `removeTask`.
- `DOMContentLoaded` should initialize the app once the page is ready.

## Test Plan
- Verify the initial page renders the expected heading, controls, and three starter tasks.
- Verify clicking Add appends a new task to the end of the ordered list.
- Verify pressing Enter in the textbox triggers the same add flow as clicking Add.
- Verify adding a task clears the textbox and returns focus to it.
- Verify empty or whitespace-only input does not add a task.
- Verify clicking a task’s `done-btn` removes only that task.
- Verify repeated add/remove actions continue working after multiple tasks are created.

## Assumptions
- Automated tests are required, and Vitest + jsdom is the default test stack because it is the lightest setup that still validates the browser DOM behavior the assignment cares about.
- Whitespace-only input will be treated as empty, and task text will be trimmed before insertion.
- The existing Express server remains unchanged; the page will continue loading `style.css` and `script.js` from `dist/`.
- The report will be delivered as a Markdown file in the repo and summarized again in the final handoff after implementation/testing.
