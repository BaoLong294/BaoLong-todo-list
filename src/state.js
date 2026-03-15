const state = {
  projects: [],
  selectedProjectId: null,
};

export function setProjects(projects) {
  state.projects = Array.isArray(projects) ? projects : [];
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

export function getState() {
  return {
    projects: state.projects,
    selectedProjectId: state.selectedProjectId,
  };
}
