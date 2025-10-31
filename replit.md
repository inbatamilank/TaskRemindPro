# Task Reminder Web Application

## Project Overview
A full-stack task reminder application built with Java Spring Boot backend, React frontend, and PostgreSQL database. Users can manage daily tasks with reminder notifications triggered in the browser.

## Tech Stack
- **Backend**: Java Spring Boot 3.2.0 with Spring Data JPA
- **Frontend**: React with Vite, Tailwind CSS
- **Database**: PostgreSQL (Neon-backed)
- **Build Tools**: Maven (backend), npm (frontend)
- **API Communication**: Axios

## Features
1. **Task Management**: Create, read, update, and delete tasks
2. **Task Properties**: Title, description, reminder time, status (pending/completed)
3. **Dashboard**: View all tasks with filtering by status (all, pending, completed)
4. **Browser Notifications**: Automatic alerts when task reminder times are reached
5. **Status Toggle**: Quick toggle between pending and completed
6. **Responsive UI**: Clean, modern interface with Tailwind CSS

## Project Structure

### Backend (`/src/main/java/com/taskreminder/`)
- `TaskReminderApplication.java` - Spring Boot application entry point
- `model/Task.java` - JPA entity for tasks
- `repository/TaskRepository.java` - Spring Data JPA repository
- `service/TaskService.java` - Business logic layer
- `controller/TaskController.java` - REST API endpoints

### Frontend (`/client/`)
- `src/App.jsx` - Main application component with state management
- `src/components/TaskForm.jsx` - Form for creating/editing tasks
- `src/components/TaskList.jsx` - Dashboard displaying all tasks
- `src/services/api.js` - Axios API service layer

## API Endpoints
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/{id}` - Get task by ID
- `GET /api/tasks/status/{status}` - Get tasks by status
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/{id}` - Update existing task
- `DELETE /api/tasks/{id}` - Delete task

## Database Schema
**tasks** table:
- `id` (bigserial, primary key)
- `title` (varchar, not null)
- `description` (varchar)
- `reminder_time` (timestamp, not null)
- `status` (varchar, not null)
- `created_at` (timestamp, not null)
- `updated_at` (timestamp, not null)

## Environment Configuration
- Backend runs on port 8080
- Frontend runs on port 5000
- Database connection via environment variables (PGHOST, PGPORT, PGDATABASE, PGUSER, PGPASSWORD)

## Recent Changes
- 2025-10-31: Initial project setup with complete task management functionality
- Browser notification system implemented with 30-second check interval
- PostgreSQL database integration with automatic schema creation
- React frontend with Tailwind CSS styling

## Development Notes
- Backend uses Hibernate JPA with auto schema update
- Frontend proxies API requests to backend (localhost:8080)
- CORS enabled for cross-origin requests
- Browser notifications require user permission

## User Preferences
None documented yet.
