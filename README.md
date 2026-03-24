# To-Do List Lab

This repository contains a CS208 browser JavaScript lab that implements a to-do list. The app lets a user add tasks, press Enter to add tasks faster, prevents empty submissions, and removes tasks when the `✖` button is clicked. Automated DOM tests verify the required behaviors.

## Running the project

- `npm install`
- `npm start`
- `npm test`

## AI Usage Citation

### Tool and model

- Tool: Codex
- Model: GPT-5-based Codex agent
- Known settings from this environment:
  - Shell: `powershell`
  - Working directory: `c:\Users\Caleb\Documents\School\Boise State University\Semesters\Spring 2026\CS208\10.03-Lab---JavaScript-in-the-Browser-Part-2`
  - Date: `2026-03-24`
  - Timezone: `America/Denver`
- Exact hidden model parameters such as temperature or top-p were not exposed in this interface, so they are not claimed here.

### Work performed with AI assistance

The AI was used to plan and implement the lab, replace the starter demo with the required to-do list interface, add the assignment-required JavaScript behaviors, create automated Vitest/jsdom tests, run the tests, generate a report file, and document the work in this README.

### Prompts used verbatim

#### Prompt 1

```text
===========asssignment instructions=============
Overview Of Tasks
In this lab, you will implement a "to-do" list in JavaScript. The user can type a task into the text box and click Add to add the task to the task list. Clicking a task's ✖ button removes the task from the list.

Tasks
Task 1: Create the HTML
Create the HTML to match what is shown in the image below.



 

Task 2: Add New Task
Add the follow functions defined and add the specified functionality:

domLoaded(), register addBtnClick() as the Add button's click event handler.

addBtnClick(), extract the text entered in the textbox, then call addTask() with the new task.

addTask():

Call document.createElement() to create a new <li> element. 
Set the new <li> element's innerHTML to the following string where NEW TASK is the addTask() parameter:
<span class="task-text">NEW TASK</span><button class="done-btn">&#10006;</button>
Call document.querySelector() to find the <ol> DOM node.
Call appendChild() on the <ol> DOM node with the new <li> element to append the <li> to the ordered list.
When the above modifications are implemented, the user should be able to type a new task, click Add, and see the new task in the list below. Each additional task added should appear at the end of the list. Clicking the ✖ next to each task should not do anything.

 

Task 3: Improve Task Entering
The user can enter tasks faster by making three improvements: 1) Clearing a newly added task from the textbox automatically, 2) Putting the focus back on the textbox after clicking Add, and 3) Allowing the user to hit Enter instead of clicking the Add button.

Make the following modifications:

In domLoaded(), add a keyup event handler for the textbox that has an event parameter.

In the keyup event handler, call addBtnClick() if the event.key is "Enter".

In addBtnClick():

Clear the textbox's value property by assigning an empty string after the call to addTask(). 
Call the textbox method focus() to put the focus back on the textbox.
When the above modifications are implemented, the user should be able to quickly type tasks and press Enter without ever having to click the Add button or manually delete the previously typed task. If the user does click Add, the focus is automatically put back on the textbox so the user doesn't have to click the textbox in order to type the next task.

 

Task 4: Prevent Empty Tasks
The user can hit Enter or click Add without typing a task, but an empty task should not be added to the list. Add an if statement in addBtnClick() to prevent calling addTask() with an empty string argument.

 

Task 5: Remove Tasks
When the user clicks the done button (✖) next to each task, the task should be removed from the list.

Make the following modifications:

In addTask():

After the existing code that appends the new list item, search the DOM for all buttons that use the done-btn class.
Register removeTask() as the last done button's click event handler.

In removeTask():

Use the parentNode property to assign a variable with event.target's parent node (event.target is the done button that was clicked, and the parent is the <li> element that contains the done button).
Call removeChild() on the <ol> element (the <li> element's parent node) to remove the <li> element.
When the above modifications are implemented, clicking on any task's ✖ button will cause the task to immediately disappear.


==========================
Please follow the assignment instructions while  referenceing the attached image. Also generate tests, test teh code, and submit me a report of what you did. 
```

#### Prompt 2

```text
PLEASE IMPLEMENT THIS PLAN:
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
```

#### Prompt 3

```text
Update the readme to contain a concise description of the repository and a citation of the AI useage. Include all prompts verbatim and describe the work done in the citation. Also include the model name, and settings.
```
