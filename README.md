# my-monorepo/README.md

# Task Management Monorepo

A full-stack task management application built with React and Express using a monorepo structure. The application allows users to manage tasks with authentication and real-time updates.

## Features

- 🔐 User authentication (login/register)
- ✅ Create, read, update, and delete tasks
- 📋 Task status management
- 📅 Due date tracking
- 🔄 Real-time task updates
- 🎨 Clean and responsive UI

## Tech Stack

### Frontend
- React
- TypeScript
- React Router
- Testing Library
- CSS Modules

### Backend
- Express
- TypeScript
- Sequelize ORM
- PostgreSQL
- JWT Authentication
- Jest

## Prerequisites

- Node.js >= 16.x
- Yarn >= 1.22.x
- Docker and Docker Compose
- PostgreSQL (if running locally)

## Getting Started

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd task-management-monorepo
   ```

2. Install dependencies:
   ```bash
   yarn install
   ```

3. Start the client:
   ```bash
   cd packages/client
   yarn start
   ```

4. Start the server:
   ```bash
   cd packages/server
   yarn start
   ```

## Contributing

Feel free to submit issues and pull requests. Please ensure that your code adheres to the project's coding standards and includes appropriate tests.