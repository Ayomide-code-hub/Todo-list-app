# TaskFlow — Project Specification

## 1. Project Overview

- **Project name:** TaskFlow — Todo List App
- **Version:** 1.0
- **Type:** Client-side web application
- **Platform:** Modern desktop and mobile browsers

TaskFlow allows users to create, view, edit, complete, filter, and delete tasks. Task data is stored in browser Local Storage.

## 2. Objectives

- Make everyday task management simple.
- Help users track pending and completed tasks.
- Preserve tasks between page visits on the same browser and device.
- Provide a responsive and accessible interface.
- Demonstrate front-end development using HTML, CSS, and vanilla JavaScript.

## 3. Scope

**Included:** task creation, viewing, editing, deletion, completion toggling, status filters, task counters, clear-completed action, Local Storage persistence, responsive styling, documentation, and GitHub Pages deployment.

**Excluded:** user accounts, authentication, cloud synchronization, remote databases, collaboration, reminders, notifications, and server-side processing.

## 4. Functional Requirements

| ID | Requirement | Description |
|---|---|---|
| FR-01 | Add task | User can add a non-empty task. |
| FR-02 | View tasks | User can see saved tasks in a list. |
| FR-03 | Complete task | User can toggle a task between pending and completed. |
| FR-04 | Edit task | User can change an existing task description. |
| FR-05 | Delete task | User can remove an individual task. |
| FR-06 | Filter tasks | User can filter the list by All, Pending, or Completed. |
| FR-07 | Save tasks | Tasks are saved and restored using Local Storage. |
| FR-08 | Task counters | Total, pending, and completed counts are displayed and updated. |
| FR-09 | Clear completed | User can remove all completed tasks after confirmation. |
| FR-10 | Responsive UI | Layout adapts to mobile, tablet, and desktop viewports. |

## 5. Non-Functional Requirements

- **Usability:** clear labels, understandable controls, and straightforward navigation.
- **Performance:** task actions should update without noticeable delay.
- **Responsiveness:** layout should remain usable on narrow and wide screens.
- **Reliability:** saved data should be loaded when the application starts.
- **Maintainability:** HTML, CSS, and JavaScript are kept in separate files.
- **Compatibility:** support current versions of major browsers.
- **Accessibility:** semantic elements, keyboard-operable controls, visible focus styles, and accessible labels.

## 6. Technology Stack

| Technology | Use |
|---|---|
| HTML5 | Page structure and content |
| CSS3 | Layout, colors, typography, and responsive design |
| Vanilla JavaScript | Task operations, filtering, counters, and persistence |
| Local Storage | Browser-based task persistence |

No framework, third-party JavaScript library, backend, or database is required. Google Fonts is used for typography; system fallbacks are provided.

## 7. Data Model and Storage

Each task is represented by an object with these fields:

| Field | Type | Description |
|---|---|---|
| id | String | Unique task identifier |
| text | String | Task description |
| completed | Boolean | Completion status |
| createdAt | Number | Creation timestamp |

The task array is serialized as JSON and saved under the Local Storage key `taskflow-tasks-v1`. On startup, the application reads and validates stored data. If no valid saved task list is available, it starts with an empty list.

Data is local to the current browser and device. It is not cloud-backed or synchronized.

## 8. User Interface Specification

The visual direction is modern and minimal:

- Light neutral page background
- Purple primary accent
- White cards with rounded corners and subtle shadows
- Clear typography and generous spacing
- Task-entry form near the top of the task panel
- Visible task filters and progress statistics
- Completed tasks visually distinguished from pending tasks
- Responsive layout for mobile, tablet, and desktop

## 9. Validation and Error Handling

- Trim leading and trailing whitespace from task descriptions.
- Reject empty or whitespace-only new tasks.
- Reject empty edited task descriptions.
- Limit task descriptions to 160 characters.
- Confirm before clearing all completed tasks.
- Start with an empty task list if stored data is missing or invalid.
- Report a storage failure to the user if Local Storage cannot be written.

## 10. Acceptance Criteria

The project is complete when:

1. A user can add a non-empty task.
2. Tasks appear in the list after being added.
3. A task can be marked completed and pending.
4. A task can be edited and deleted.
5. All, Pending, and Completed filters work.
6. Task counters update after task changes.
7. Completed tasks can be cleared after confirmation.
8. Tasks persist after refreshing the page in the same browser.
9. The interface is usable on mobile, tablet, and desktop.
10. The project is pushed to GitHub and published using GitHub Pages.

## 11. Deployment

Deploy from the repository's `main` branch and `/ (root)` directory using GitHub Pages. The root must contain `index.html`.

- **Repository:** `https://github.com/YOUR-GITHUB-USERNAME/todo-list-app`
- **Live app:** `https://YOUR-GITHUB-USERNAME.github.io/todo-list-app/`

Replace the placeholder with the actual GitHub username after publishing.
