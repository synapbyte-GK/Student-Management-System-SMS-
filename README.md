# Student Management System

A lightweight student registry built with HTML, CSS, and vanilla JavaScript. It runs in the browser without a backend or build step.

**Live demo:** https://incandescent-squirrel-037235.netlify.app  
**Source:** https://github.com/synapbyte-GK/Student-Management-System-SMS-

## Features

- Add, edit, view, and delete student records
- Search, filter, sort, and paginate the student list
- Select and delete multiple students
- View enrollment, CGPA, attendance, and at-risk statistics with charts
- Import and export student records as CSV
- Undo student deletions and restore sample data
- Save records in browser `localStorage`

## Run locally

No dependencies or build tools are required. Open `index.html` in a browser, or start a local server from the project directory:

```powershell
python -m http.server 8000
```

Then visit http://127.0.0.1:8000.

## CSV format

CSV imports expect a header row followed by these columns in order:

```text
Roll No,Name,Email,Department,Semester,GPA,Attendance,Fee Status
```

Department values should match one of the departments in the app. Fee status is `Paid` or `Pending`. Exported files use the same format.

## Data and privacy

Student records are stored in the browser's local storage on the current device and browser. They are not synchronized to a server. Clearing browser storage removes saved records; use CSV export to keep a backup.

## Project files

- `index.html` — page structure and dialogs
- `style.css` — layout, styling, and responsive behavior
- `script.js` — student management, charts, and CSV functionality
