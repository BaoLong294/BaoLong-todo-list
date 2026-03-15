import "./style.css";

import { loadData, saveData } from "./storage.js";
import { Task } from "./task.js";
import { Project } from "./project.js";
import {
  sidebarNavigation,
  addTaskModal,
  addProjectModal,
  displaySelectedDate,
  renderSidebarTabs,
  renderProjectList,
  renderProjectContent,
  taskInforPopup,
  bindTaskPopupEvents,
  bindTaskEvents,
} from "./renderUI.js";
import {
  setProjects,
  setSelectedProjectId,
  getProjects,
  getSelectedProjectId,
  getSelectedProject,
  setCurrentView,
  getCurrentView,
  getState,
} from "./state.js";

// HANDLE SIDEBAR TAB
function handleViewChange(view) {
  setCurrentView(view);

  if (view === "completed" || view === "today") {
    setSelectedProjectId(null);
  }

  updateUI();
}

// CREATE NEW TASK
function createTask(data) {
  const newTask = new Task(data);
  const selectedProject = getSelectedProject();

  if (selectedProject) {
    selectedProject.addTask(newTask);
    saveData(getState());
    updateUI();
  } else {
    alert("Please select a project first to add a task!");
  }
}

const taskModal = addTaskModal(createTask);

// CREATE NEW PROJECT
function creatProject(name) {
  const newProject = new Project(name);

  const projects = getProjects();
  projects.push(newProject);

  setProjects(projects);
  setSelectedProjectId(newProject.id);
  setCurrentView("project");

  saveData(getState());
  updateUI();
}

const projectModal = addProjectModal(creatProject);

// TOGGLE TO COMPLETE TASK
function toggleTaskComplete(taskId) {
  const projects = getProjects();
  let taskToToggle = null;

  projects.forEach((p) => {
    const found = p.tasks.find((t) => t.id === taskId);
    if (found) taskToToggle = found;
  });

  if (taskToToggle) {
    taskToToggle.toggleStatus();
    saveData(getState());
    setTimeout(updateUI, 300);
  }
}

// CLICK TASK TITLE TO OPEN INFOR POPUP
function clickTaskTitle(taskId) {
  const allTasks = getProjects().flatMap((p) => p.tasks);
  const taskClicked = allTasks.find((t) => t.id === taskId);

  taskInforPopup(taskClicked);
}

// UPDATE SIDEBAR AND CONTENT UI FUNCTION
function updateUI() {
  const projects = getProjects();
  const currentView = getCurrentView();
  const selectedId = getSelectedProjectId();
  const seletedProject = getSelectedProject();

  renderSidebarTabs(currentView);
  renderProjectList(projects, selectedId, onProjectSelect);

  if (currentView === "completed") {
    const allCompletedTasks = projects
      .flatMap((p) => p.tasks)
      .filter((t) => t.completed);
    renderProjectContent(
      { name: "Completed", tasks: allCompletedTasks },
      toggleTaskComplete,
    );
  } else if (currentView === "today") {
    renderProjectContent({ name: "Today", tasks: [] }, toggleTaskComplete);
  } else {
    const incompletedTask = seletedProject.tasks.filter((t) => !t.completed);
    renderProjectContent(
      { name: seletedProject.name, tasks: incompletedTask },
      toggleTaskComplete,
    );
  }
}

function onProjectSelect(projectId) {
  setCurrentView("project");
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

  sidebarNavigation(handleViewChange);
  displaySelectedDate();
  bindTaskEvents(toggleTaskComplete, clickTaskTitle);
  bindTaskPopupEvents();
  updateUI();
}

initApp();
