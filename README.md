# TaskFlow — Todo List App

A modern, responsive Todo List application built with **HTML5, CSS3, and vanilla JavaScript**. Add, edit, complete, filter, and delete tasks, with data saved in your browser using Local Storage.

## Features

- Add, edit, and delete tasks
- Mark tasks as completed or pending
- Filter by All, Pending, and Completed
- View total, pending, and completed task counts
- Clear completed tasks (with confirmation)
- Save tasks in browser Local Storage
- Responsive modern interface for mobile, tablet, and desktop
- No framework, backend, or build tools required

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript
- Browser Local Storage

## Project Structure

```text
todo-list-app/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── README.md
└── spec.md
```

## Run Locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

You can also open the folder in Visual Studio Code and use the Live Server extension. No build step is needed.

## How to Use

1. Type a task in the input field and click **Add task**.
2. Tick the checkbox to complete a task.
3. Use the pencil button to edit a task.
4. Use the × button to delete a task.
5. Select **All**, **Pending**, or **Completed** to filter tasks.
6. Click **Clear completed** to remove completed tasks.

## Data Storage

Tasks are saved in Local Storage in the current browser on the current device. They are not uploaded to a server or automatically synchronized with other devices. Clearing the browser's site data can erase saved tasks.

## Deploy with GitHub Pages

1. Create a GitHub repository named `todo-list-app`.
2. Upload all files and folders in this project.
3. Commit and push them to the `main` branch.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch `main` and folder `/ (root)`, then save.
7. Wait for GitHub Pages to finish publishing.

Expected URLs:

- Repository: `https://github.com/YOUR-GITHUB-USERNAME/todo-list-app`
- Live app: `https://YOUR-GITHUB-USERNAME.github.io/todo-list-app/`

Replace `YOUR-GITHUB-USERNAME` with your GitHub username.

## Specification

See [spec.md](spec.md) for the project objectives, scope, requirements, data model, interface guidelines, and acceptance criteria.

## Author

**Your Name**

## License

Created for educational and learning purposes. Add a license file if you plan to distribute the project under a specific open-source license.
