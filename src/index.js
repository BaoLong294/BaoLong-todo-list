import "./style.css";

import { loadData, saveData } from "./storage.js";
import { Task } from "./task.js";
import { Project } from "./project.js";
import {
  addTaskModal,
  displaySelectedDate,
  renderProjectList,
  renderProjectContent,
} from "./renderUI.js";
import {
  setProjects,
  setSelectedProjectId,
  getProjects,
  getSelectedProjectId,
  getSelectedProject,
  getState,
} from "./state.js";

// CREATE NEW TASK
function createTask(data) {
  const newTask = new Task(data);
  const selectedProject = getSelectedProject();
  selectedProject.addTask(newTask);

  saveData(getState());

  renderProjectContent(selectedProject);
}

const modal = addTaskModal(createTask);

// UPDATE SIDEBAR AND CONTENT UI FUNCTION
function updateUI() {
  renderProjectList(getProjects(), getSelectedProjectId(), onProjectSelect);

  const selectedProject = getSelectedProject();
  if (selectedProject) {
    renderProjectContent(selectedProject);
  }
}

function onProjectSelect(projectId) {
  setSelectedProjectId(projectId);
  saveData(getState());
  updateUI();
}

// DATA INITIALIZATION LOGIC
function initApp() {
  let data = loadData();

  if (!data) {
    const welcome = new Project("Welcome");
    welcome.addTask(
      new Task({ title: "Click Add task button to create task" }),
    );
    welcome.addTask(
      new Task({ title: "Tick the checkbox if you have completed the task" }),
    );

    setProjects([welcome]);
    setSelectedProjectId(welcome.id);
    saveData(getState());
    data = loadData();
  }

  setProjects(data.projects);
  setSelectedProjectId(data.selectedProjectId);

  displaySelectedDate();

  updateUI();
}

initApp();
