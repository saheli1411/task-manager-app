# Task Management Application

## Overview
A simple full-stack task management web application where users can create, view, update, and delete tasks.

## Tech Stack
- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Database: MongoDB

## Features
- Add new tasks
- View all tasks
- Update task status
- Delete tasks
- Persistent data storage

## Setup Instructions

## API Endpoints

### Get All Tasks
- Method: GET
- Endpoint: /api/tasks

### Create Task
- Method: POST
- Endpoint: /api/tasks
- Body:
```json
{
  "title": "Task title",
  "status": "Pending"
}


### Backend
```bash
cd backend
npm install
npx nodemon server.js
