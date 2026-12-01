# Student Management System — Frontend

This directory contains the React frontend for the Student Management System. It provides pages and forms for viewing, adding, editing, and deleting student records through the Spring Boot backend REST API.

## Technology Stack

- React 19
- Create React App (`react-scripts`)
- React Router
- Redux Toolkit
- React Redux
- Axios
- Bootstrap 5
- React Toastify

## Features

- View the student list.
- Navigate to the add-student form.
- Add a student record.
- Edit an existing student record.
- Delete a student record.
- Display success and error notifications with React Toastify.

## Project Structure

```text
stdmgmt/
├── public/
├── src/
│   ├── components/
│   │   ├── AddStudent.js
│   │   ├── EditStudent.js
│   │   ├── Header.js
│   │   └── StudentInfo.js
│   ├── css/
│   ├── pages/
│   │   ├── AddStudentPage.js
│   │   ├── EditStudentPage.js
│   │   └── StudentPage.js
│   ├── redux/
│   │   ├── StudentSlice.js
│   │   └── store.js
│   ├── App.js
│   └── index.js
├── package.json
└── README.md
```

## How the Frontend Works

1. React Router maps browser paths to the student pages.
2. React components render the student list and data-entry forms.
3. Redux Toolkit manages the student state and asynchronous API actions.
4. Axios sends HTTP requests to the Spring Boot backend.
5. React Toastify displays operation feedback.

## Prerequisites

- Node.js
- npm
- The Spring Boot backend and MySQL database configured and running

## Installation

Open a terminal in this frontend directory and install the dependencies:

```bash
npm install
```

## Run the Development Server

```bash
npm start
```

The app normally opens at:

```text
http://localhost:3000
```

The frontend currently sends requests to:

```text
http://localhost:8080/react_axios_demo/api
```

Make sure the backend is running at that address before using the student-management features.

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Starts the development server |
| `npm test` | Runs the test runner |
| `npm run build` | Creates an optimized production build in `build/` |
| `npm run eject` | Ejects the Create React App configuration (one-way operation; generally not needed) |

## Application Routes

| Route | Page |
|---|---|
| `/students` | Student list |
| `/add` | Add student |
| `/edit/:id` | Edit student |
| `/` and other unmatched paths | Student list (fallback route) |

## Backend API Integration

The Redux async actions use Axios to call these backend endpoints:

| Operation | Method | Endpoint |
|---|---|---|
| Fetch all students | GET | `/student` |
| Add student | POST | `/student` |
| Fetch one student | GET | `/students/{sid}` |
| Update student | PATCH | `/student/{id}` |
| Delete student | DELETE | `/student/{id}` |

The API base URL currently appears in the Redux async actions in `src/redux/StudentSlice.js`. If the backend address changes, update the corresponding URLs there.

## Build for Production

```bash
npm run build
```

The optimized static files are generated in the `build/` directory. These files can be served by a suitable static web server. The Spring Boot backend must be deployed separately unless you deliberately configure a server to host both.

## Troubleshooting

- **API/network error:** Confirm that MySQL and the Spring Boot backend are running.
- **Connection refused:** Check that the backend is listening on port `8080`.
- **CORS error:** Confirm that the backend CORS configuration allows the frontend origin.
- **No student records:** Confirm that the `react_axios_demo` database and `student` table exist, and optionally load `database/sample-data.sql`.

## Related Documentation

- [Main project README](../../README.md)
- [Backend README](../../backend/react_axios_demo/README.md)
