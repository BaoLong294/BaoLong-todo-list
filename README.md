# BAOLONG TODO LIST

## Introduction

BaoLong Todo List is a task management web application built as part of The Odin Project. The main purpose of this project is to practice building a larger front-end application with modular JavaScript, local storage, and dynamic DOM rendering. Users can create projects, add tasks, mark tasks as completed, view tasks due today, inspect task details in a popup, and delete projects.

## Live Demo

[View Live Demo](https://baolong294.github.io/BaoLong-todo-list/)

## Project Goal

- Apply and strengthen knowledge of HTML to structure a multi-section user interface.
- Practice CSS layout and styling, especially for sidebar navigation, popups, and task lists.
- Build a larger JavaScript application using modules instead of writing everything in one file.
- Learn how to manage application state for projects, tasks, selected views, and selected projects.
- Practice saving and restoring application data with `localStorage`.
- Implement interactive features such as modal forms, task completion, task detail popups, and project deletion.
- Improve debugging skills by handling UI edge cases and state synchronization.

## Project Planning & Design

- **User Flow Diagram**  
  [View PDF](src/docs/User-flow.pdf)

- **Sitemap**
  [View PDF](src/docs/Sitemap.pdf)

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6 Modules)
- date-fns
- Local Storage API
- Git
- GitHub
- VS Code
- Webpack

## Features Implemented

- Create multiple projects.
- Add tasks with title, description, due date, and priority.
- Mark tasks as completed with a custom checkbox UI.
- Automatically hide completed tasks from the active project view.
- View all completed tasks inside the Completed tab.
- View all tasks due today inside the Today tab.
- Display the project name beside tasks in the Today view.
- Open a task information popup when clicking a task title.
- Close popups with cancel buttons, close buttons, overlay clicks, or outside clicks where appropriate.
- Persist projects, tasks, current view, and selected project with `localStorage`.
- Delete projects directly from the sidebar.
- Automatically switch to the first remaining project after deleting the current project, or fall back to the Today view when no projects remain.

## Skills Demonstrated

- **DOM Manipulation**: Dynamically created and updated projects, tasks, sidebar items, and popups through JavaScript.
- **Event Handling**: Managed click, change, submit, and outside-click interactions across multiple UI components.
- **State Management**: Stored and synchronized `projects`, `selectedProjectId`, and `currentView` in a centralized state module.
- **Modular JavaScript**: Split the application into separate files for state, rendering, storage, models, and utilities.
- **Data Persistence**: Used `localStorage` to save and restore the application state after page reloads.
- **Conditional Rendering**: Rendered different task lists for project view, Today view, and Completed view.
- **UI/UX Thinking**: Improved usability with hover actions, popup behavior, filtered task views, and automatic fallback logic after deletion.
- **Debugging**: Fixed issues related to event bubbling, stale popup data, selected view persistence, and rendering edge cases.
- **Component Thinking**: Built reusable rendering and binding functions for repeated UI behavior.
- **Version Control**: Practiced structuring work into clear feature steps and meaningful commits.

## Lessons Learned

- **Biggest challenge**: Managing application state across multiple views was the hardest part of the project. Once tasks could appear in Project, Today, and Completed views, the rendering logic became much more complex.
- **How I solved it**: I separated state logic, UI rendering, and storage into different modules. That made it easier to reason about what should happen when a user clicks, toggles, adds, deletes, or reloads the page.
- **General lesson**: This project taught me that larger front-end apps depend heavily on good state design. Writing code is only one part of the work; planning data flow, event flow, and rendering flow is just as important.
- **Another important lesson**: Small UI features often reveal hidden complexity. Features like Today view, Completed view, popup closing behavior, and delete project logic required much more thought than they first seemed to need.
- **State persistence lesson**: I learned that UI state such as the current view and selected project must be saved together with the data itself, otherwise the app can reload into an inconsistent state.
- **Personal takeaway**: This project gave me much more confidence in building non-trivial JavaScript applications and proved that I can break a large problem into smaller, manageable steps.

## Credits / Attribution

- **date-fns**:
  - Author: Sasha Koss
  - Source: https://github.com/date-fns/date-fns

- **Noto Sans Font**:
  - Author: Google Fonts
  - Source: https://fonts.google.com/specimen/Noto+Sans
  - License: Open Font License

- **SVG Icons**:
  - Source: assets/icons.svg
  - Notes: Icons were used as part of the UI for add task, today, completed, hashtag, and delete actions.

- **Project Brief**:
  - Source: https://www.theodinproject.com/lessons/node-path-javascript-todo-list
  - Notes: This project was developed as part of the Todo List assignment in The Odin Project curriculum.

## Contact

- GitHub: [@BaoLong294](https://github.com/BaoLong294)
- Email: longbao2904@gmail.com
- LinkedIn: [Long Bảo](https://www.linkedin.com/in/long-b%E1%BA%A3o-a9226a377/)
