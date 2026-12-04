# APEX EVENTS – Event Management System

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-API-black?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![Status](https://img.shields.io/badge/Development-In%20Progress-orange)

## Project Overview

APEX EVENTS is a full-stack web-based Event Management System designed to simplify event planning, organization and management through a centralized platform. The application aims to connect users and event administrators while reducing manual work and improving the event management experience.

This project is being developed as an academic major project using the MERN stack (MongoDB, Express.js, React and Node.js).

## Project Objectives

- Provide a user-friendly platform for event management.
- Enable user registration and authentication.
- Provide separate user and administrator interfaces.
- Store and manage application data using MongoDB Atlas.
- Reduce manual effort involved in organizing events.
- Build a scalable and maintainable full-stack application.

## Features and Development Scope

The initial development focuses on:

- Frontend interface and navigation.
- User registration and login.
- Backend API development and frontend integration.
- MongoDB Atlas database connectivity.
- Administrator login and dashboard development.

Event creation, booking and advanced management functionality form part of the planned development scope.

## Technology Stack

| Technology | Purpose |
| --- | --- |
| React.js | Frontend development |
| Vite | Frontend development server and build tooling |
| HTML, CSS and JavaScript | User interface and application logic |
| Node.js | Backend runtime |
| Express.js | Backend framework and REST APIs |
| MongoDB Atlas | Cloud database |
| bcrypt | Password hashing |
| Git and GitHub | Version control and collaboration |

## System Architecture

```mermaid
flowchart TD
    A[User / Administrator] --> B[React Frontend]
    B <-->|HTTP / REST API| C[Node.js and Express.js Backend]
    C <-->|Database Operations| D[(MongoDB Atlas)]
```

## Project Structure

```text
Major-project/
├── backend/       # Backend application and database integration
├── frontend/      # React user interface
└── README.md      # Project documentation
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- MongoDB Atlas account and database connection URI

### 1. Clone the repository

```bash
git clone https://github.com/adityaguptacs16/Major-project.git
cd Major-project
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file in the backend application directory. Example configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secure_random_secret
```

These are example environment variable names. Match them to the names used in the backend source code, and include any additional variables required by the application.

Ensure your MongoDB Atlas database user has the necessary permissions and your current IP address is allowed in the Atlas Network Access settings.

Start the backend from the directory containing `server.js`:

```bash
node server.js
```

Expected local backend URL: `http://localhost:5000`

### 3. Set up the frontend

Open a separate terminal from the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, typically `http://localhost:5173`.

If Vite uses a different port, ensure the backend CORS configuration allows that frontend origin. Also ensure the frontend API base URL matches the backend URL.

## Security Considerations

- Keep database credentials and authentication secrets in environment variables.
- Never commit `.env` files or real credentials to GitHub.
- Exclude `node_modules/` from version control.
- Use hashed passwords instead of storing plaintext passwords.
- Restrict database network access and protect administrator functionality.

## Current Project Status

**Development stage: Approximately 30% (initial academic milestone).**

The current phase focuses on establishing the frontend, backend, database connectivity, authentication and administrator interface. Further integration, testing and feature development are ongoing.

## Future Scope

- Event creation, editing and deletion.
- Event browsing and registration.
- Ticket booking and management.
- Online payment integration.
- Email notifications and booking confirmations.
- QR-code-based tickets and attendance tracking.
- Advanced administrator dashboard and analytics.
- Improved security, testing and cloud deployment.

## Repository

[APEX EVENTS – GitHub Repository](https://github.com/adityaguptacs16/Major-project)

## Conclusion

APEX EVENTS aims to provide a centralized, efficient and user-friendly solution for digital event management. The project demonstrates the practical application of full-stack web development, database integration and authentication in a real-world problem domain.

---

**APEX EVENTS | Academic Major Project | Under Development**
