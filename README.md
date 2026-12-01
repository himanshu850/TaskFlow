# TaskFlow — Full-Stack Task Management Application

TaskFlow is a full-stack productivity application built with Angular, Spring Boot and MySQL. It allows users to create, manage, update, delete and track their daily tasks through a responsive dashboard.

## Features

- Create, read, update and delete tasks
- Mark tasks as completed or pending
- Real-time search by title and description
- Filter tasks by completion status
- Dynamic dashboard statistics
- Task completion progress bar
- Responsive user interface
- Reusable Angular components
- RESTful API integration
- Persistent MySQL database storage
- Input validation and exception handling
- 12 passing backend unit tests

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Angular 22, TypeScript, HTML5, CSS3 |
| Backend | Java 21, Spring Boot, Spring Data JPA |
| Database | MySQL, Hibernate |
| Testing | JUnit Jupiter, Mockito, Postman |
| Build Tools | Maven, npm, Angular CLI |
| Version Control | Git, GitHub |

## System Architecture

Angular Frontend → REST API → Spring Boot Controller → Service Layer → Repository Layer → MySQL

The frontend uses standalone Angular components, signals, computed signals, dependency injection and HttpClient.

The backend follows a layered architecture with separate controller, service, repository and entity classes.

## REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Retrieve all tasks |
| GET | /api/tasks/:id | Retrieve an individual task |
| POST | /api/tasks | Create a task |
| PUT | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |
| GET | /api/health | Backend health check |

## Getting Started

### Prerequisites

- Java 21
- MySQL Server
- Node.js compatible with Angular 22
- npm

### Database Setup

Create a MySQL database named `taskflow_db`.

Hibernate automatically creates the required table when the backend starts.

### Backend Setup

Navigate to `taskflow-backend`.

Configure the following environment variables:

- DB_URL
- DB_USERNAME
- DB_PASSWORD

Run the Maven wrapper:

Windows: `.\mvnw.cmd spring-boot:run`

Linux/macOS: `./mvnw spring-boot:run`

Backend URL: http://localhost:8080

### Frontend Setup

Navigate to `taskflow-frontend`.

Run `npm ci` to install dependencies.

Run `npm start` to start the Angular development server.

Frontend URL: http://localhost:4200

### Backend Unit Tests

From the backend directory, execute:

`.\mvnw.cmd test "-Dtest=TaskServiceTest"`

The service-layer tests cover CRUD operations, validation and exception handling using Mockito.

Frontend automated testing is planned for a future improvement.

## Future Improvements

- User authentication and authorization
- Task priorities and due dates
- Angular automated tests
- Docker containerization
- CI/CD using GitHub Actions
- Cloud deployment

## Author

Developed as a personal full-stack software engineering portfolio project.