# Student Record Management System

A simple Node.js application for the FSD Node.js class test.

## Requirements covered

- Built-in `http` module for the HTTP server
- Built-in `fs` module for storing student records
- Server runs on port `3000`
- Student form contains:
  - Student Name
  - Roll Number
  - Course
  - Email
  - Add Student button
- Records are stored in `students.json`
- `/students` route displays all stored records
- No Express or external npm package is used

## How to run

1. Install Node.js.
2. Open this project folder in VS Code.
3. Open the terminal.
4. Run:

```bash
node server.js
```

5. Open:

```text
http://localhost:3000
```

6. Add a student.
7. Open `/students` to view the saved records.

## Files

- `server.js` - main Node.js server
- `students.json` - student data storage
- `README.md` - project instructions
