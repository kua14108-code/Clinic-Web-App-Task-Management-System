# Clinic Web App – Task Management System

## Project Overview

Clinic Web App is a full-stack web application designed as a **task management system** for clinics and medical organizations.  
The main purpose of the application is to help doctors and medical staff efficiently manage daily tasks related to patient care, appointments, and internal clinic operations.

The system allows users to:
- Register and authenticate securely
- Create, view, update, and delete tasks
- Track task deadlines
- View personal task statistics
- Work with tasks in a structured and user-friendly interface

This project follows a **client–server architecture** and is implemented using the **MERN stack**.
## Application Type and Purpose

**Application Type:**  
Web Application (Client–Server Architecture)

**Category:**  
Task Manager / Clinic Management Support System

**Purpose:**  
- Organize medical and administrative tasks  
- Assign tasks to specific users  
- Track task status and responsibility  
- Provide secure access through authentication  

**Target Users:**  
- Doctors  
- Nurses  
- Clinic administrators  
- Medical staff  
---

## System Architecture

The application is built using a **separated frontend and backend architecture**:

### Client (Frontend)
- Built with **React + Vite**
- Responsible for UI, routing, and user interaction
- Communicates with the backend via REST API
- Handles authentication state using context
- Runs on a fixed development port (Vite)

### Server (Backend)
- Built with **Node.js + Express**
- Provides REST API endpoints
- Handles authentication, authorization, and business logic
- Connects to MongoDB for data persistence
- Uses JWT-based authentication

### Database
- **MongoDB (MongoDB Atlas)**
- Stores users, tasks, and metadata
- Uses indexes for performance optimization

---

## Database Schema Description

### User Schema
- `email` (String, unique, required)
- `password` (String, hashed, required)
- `createdAt` (Date)
- `updatedAt` (Date)

### Task Schema
- `title` (String, required)
- `description` (String, required)
- `date` (Date, default: current date)
- `user` (ObjectId, reference to User)
- `updatesCount` (Number, default: 0)
- `createdAt` (Date)
- `updatedAt` (Date)

Each task belongs to a specific user.

---

## MongoDB Queries

The project uses standard MongoDB queries and aggregations, including:

- `find()` – retrieve all tasks for a user
- `findById()` – retrieve a single task
- `save()` – create a new task
- `findByIdAndDelete()` – delete a task
- `findOneAndUpdate()` – update task data and increment update counter
- `aggregate()` – calculate task statistics (total, past, future tasks)

Example aggregation use case:
- Counting total tasks
- Separating past and future tasks based on date

---

## API Documentation

### Authentication Endpoints
- `POST /api/auth/register` – register a new user
- `POST /api/auth/login` – user login
- `POST /api/auth/logout` – user logout
- `GET /api/auth/verify` – verify JWT token
- `GET /api/auth/me` – get authenticated user data

### Task Endpoints
- `GET /api/tasks` – get all user tasks
- `POST /api/tasks` – create a new task
- `GET /api/tasks/:id` – get a single task
- `PUT /api/tasks/:id` – update a task
- `DELETE /api/tasks/:id` – delete a task
- `GET /api/tasks/stats` – get task statistics

All task endpoints are protected and require authentication.

---

## Indexing and Optimization Strategy

To improve database performance, indexes are used:

- Compound index on `user` and `date` fields in the Task collection
- This allows faster filtering and sorting of tasks per user
- Aggregation pipelines are optimized to minimize unnecessary data processing

Example:
```js
taskSchema.index({ user: 1, date: 1 });
### Frontend (Client)
- **Framework:** React + Vite
- **UI Styling:** Tailwind CSS
- **State Management:** React Context API
- **Routing:** React Router
- **Communication:** Axios (REST API)

### Backend (Server)
- **Runtime:** Node.js
- **Framework:** Express.js
- **Authentication:** JWT (JSON Web Token)
- **Security:** Password hashing, protected routes
- **API Style:** RESTful API

### Database
- **Database:** MongoDB Atlas
- **ODM:** Mongoose
- **Data Storage:** Users and Tasks collections