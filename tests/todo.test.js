import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { JSDOM } from "jsdom";

const projectRoot = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(projectRoot, "index.html"), "utf8");
const script = fs.readFileSync(path.join(projectRoot, "dist", "script.js"), "utf8");

function loadApp() {
  const dom = new JSDOM(html, {
    runScripts: "outside-only",
    url: "http://localhost/"
  });

  const { window } = dom;
  window.eval(script);
  window.domLoaded();
  return window;
}

function getTaskTexts(window) {
  return Array.from(window.document.querySelectorAll(".task-text")).map(function(task) {
    return task.textContent;
  });
}

describe("to-do list app", function() {
  it("renders the expected starter tasks and controls", function() {
    const window = loadApp();
    const document = window.document;

    expect(document.querySelector("h1").textContent).toBe("To-Do List");
    expect(document.getElementById("task-input")).not.toBeNull();
    expect(document.getElementById("add-btn").textContent).toBe("Add");
    expect(getTaskTexts(window)).toEqual([
      "Clean bathroom",
      "Study for big exam",
      "Feed fish"
    ]);
  });

  it("adds a task to the end of the list when Add is clicked", function() {
    const window = loadApp();
    const document = window.document;
    const taskInput = document.getElementById("task-input");
    const addButton = document.getElementById("add-btn");

    taskInput.value = "Complete JavaScript lab";
    addButton.click();

    expect(getTaskTexts(window)).toEqual([
      "Clean bathroom",
      "Study for big exam",
      "Feed fish",
      "Complete JavaScript lab"
    ]);
  });

  it("adds a task when Enter is pressed in the textbox", function() {
    const window = loadApp();
    const document = window.document;
    const taskInput = document.getElementById("task-input");

    taskInput.value = "Buy groceries";
    taskInput.dispatchEvent(new window.KeyboardEvent("keyup", { key: "Enter", bubbles: true }));

    expect(getTaskTexts(window)).toContain("Buy groceries");
  });

  it("clears the textbox and restores focus after adding a task", function() {
    const window = loadApp();
    const document = window.document;
    const taskInput = document.getElementById("task-input");
    const addButton = document.getElementById("add-btn");

    taskInput.value = "Walk dog";
    addButton.click();

    expect(taskInput.value).toBe("");
    expect(document.activeElement).toBe(taskInput);
  });

  it("does not add empty or whitespace-only tasks", function() {
    const window = loadApp();
    const document = window.document;
    const taskInput = document.getElementById("task-input");
    const addButton = document.getElementById("add-btn");

    taskInput.value = "   ";
    addButton.click();

    expect(getTaskTexts(window)).toEqual([
      "Clean bathroom",
      "Study for big exam",
      "Feed fish"
    ]);
    expect(document.activeElement).toBe(taskInput);
  });

  it("removes only the clicked task", function() {
    const window = loadApp();
    const document = window.document;
    const doneButtons = document.querySelectorAll(".done-btn");

    doneButtons[1].click();

    expect(getTaskTexts(window)).toEqual([
      "Clean bathroom",
      "Feed fish"
    ]);
  });

  it("continues to work through repeated add and remove actions", function() {
    const window = loadApp();
    const document = window.document;
    const taskInput = document.getElementById("task-input");
    const addButton = document.getElementById("add-btn");

    taskInput.value = "Task four";
    addButton.click();
    taskInput.value = "Task five";
    addButton.click();

    document.querySelectorAll(".done-btn")[0].click();
    document.querySelectorAll(".done-btn")[2].click();

    expect(getTaskTexts(window)).toEqual([
      "Study for big exam",
      "Feed fish",
      "Task five"
    ]);
  });
});
