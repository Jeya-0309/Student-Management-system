# Student Management System

A full-stack web application to manage student records. Users can add, view, update, delete, and search student details through a simple and responsive interface.

## Live Demo

- **Frontend:** https://student-management-system-gray-sigma.vercel.app
- **Backend API:** https://student-management-system-h8ad.onrender.com

## Tech Stack

**Frontend**
- React.js
- CSS
- Axios

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**Deployment**
- Vercel (Frontend)
- Render (Backend)
- MongoDB Atlas (Database)

## Features

- Add a new student
- View all students
- Search and filter students
- Update student details
- Delete individual student records
- Bulk insert student records
- Bulk update student status
- Search using MongoDB query operators

## Project Structure

```text
Student-Management-System/
├── backend/
│   ├── index.js
│   ├── package.json
│   └── .gitignore
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── .gitignore
│
└── .gitignore
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/students` | Add a student |
| POST | `/students/bulk` | Add multiple students |
| GET | `/students` | Get all students |
| GET | `/students/course/:course` | Filter by course |
| PATCH | `/students/:id` | Update a student |
| PATCH | `/students/bulk/status` | Bulk update status |
| DELETE | `/students/:id` | Delete a student |
| DELETE | `/students` | Delete all students |
| POST | `/students/search` | Search students |

## Database

MongoDB Atlas is used to store student records.

- Database: `studentDB`
- Collection: `students`

