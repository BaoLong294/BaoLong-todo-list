import { Project } from "./project.js";
import { Task } from "./task.js";

const state = {
  projects: [],
  selectedProjectId: null,
  currentView: "project",
};

export function setProjects(projects) {
  if (!projects) {
    state.projects = [];
    return;
  }

  state.projects = projects.map((p) => {
    const project = new Project(p.name);

    project.id = p.id;

    project.tasks = p.tasks.map((t) => {
      const task = new Task({
        title: t.title,
        description: t.description,
        date: t.date,
        priority: t.priority,
        projectName: t.projectName,
      });
      task.id = t.id;
      task.completed = t.completed ?? false;
      return task;
    });

    return project;
  });
}

export function getProjects() {
  return state.projects;
}

export function setSelectedProjectId(projectId) {
  state.selectedProjectId = projectId ?? null;
}

export function getSelectedProjectId() {
  return state.selectedProjectId;
}

export function getSelectedProject() {
  return (
    state.projects.find((project) => project.id === state.selectedProjectId) ||
    null
  );
}

export function setCurrentView(view) {
  state.currentView = view;
}

export function getCurrentView() {
  return state.currentView;
}

export function getState() {
  return {
    projects: state.projects,
    selectedProjectId: state.selectedProjectId,
    currentView: state.currentView,
  };
}
