# AI-Powered Smart Employee Onboarding and Resource Allocation System

A full-stack web application built with **React.js** and **Express.js** that uses intelligent algorithms to automate employee onboarding workflows and optimize resource allocation.

## Features

### AI-Powered Onboarding
- Auto-generates personalized onboarding plans based on role, department, and skills
- Creates department-specific task checklists for each new hire
- Predicts onboarding completion timelines
- Provides AI insights and warnings for at-risk onboardings

### Smart Resource Allocation
- Recommends equipment, workspaces, mentors, and training based on employee profile
- Scores each resource match (0–100) with reasoning
- Tracks resource availability and assignments in real time
- Supports allocate/deallocate workflows

### Dashboard & Management
- Real-time analytics: progress, task completion, department breakdown
- Employee CRUD with onboarding progress tracking
- Interactive task checklists that update progress automatically
- Modern dark-themed UI

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Frontend | React 19, React Router, Vite        |
| Backend  | Express.js, Node.js                 |
| Data     | In-memory store (easily swappable)  |
| AI Logic | Rule-based intelligent engine       |

## Project Structure

```
MyDemoProject/
├── backend/
│   ├── server.js              # Express entry point
│   ├── routes/api.js          # API route definitions
│   ├── controllers/           # Request handlers
│   ├── services/aiService.js  # AI onboarding & allocation logic
│   └── data/store.js          # In-memory data store
├── frontend/
│   ├── src/
│   │   ├── pages/             # Dashboard, Employees, Resources, etc.
│   │   ├── components/        # Layout, shared UI
│   │   └── services/api.js    # API client
│   └── vite.config.js         # Dev server with API proxy
└── README.md
```

## Getting Started

### Prerequisites
- Node.js 18+ installed

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Run the Application

Start the backend (port 5000):

```bash
cd backend
npm run dev
```

Start the frontend (port 3000) in a separate terminal:

```bash
cd frontend
npm run dev
```

Open **http://localhost:3000** in your browser.

## API Endpoints

| Method | Endpoint                              | Description                        |
|--------|---------------------------------------|------------------------------------|
| GET    | `/api/dashboard`                      | Dashboard analytics                |
| GET    | `/api/employees`                      | List all employees                 |
| POST   | `/api/employees`                      | Create employee + AI plan          |
| GET    | `/api/employees/:id/plan`             | AI onboarding plan                 |
| GET    | `/api/employees/:id/recommendations`  | AI resource recommendations        |
| GET    | `/api/employees/:id/tasks`            | Onboarding tasks                   |
| PATCH  | `/api/employees/:id/tasks/:taskId`    | Update task completion             |
| GET    | `/api/resources`                      | List all resources                 |
| POST   | `/api/resources/allocate`             | Allocate resource to employee      |

## Sample Data

The app ships with two sample employees (Alex Rivera – Engineering, Emily Watson – Marketing) and 14 resources (laptops, monitors, desks, mentors, training modules) so you can explore immediately.

## Future Enhancements

- Connect to OpenAI/Claude API for natural-language onboarding plans
- PostgreSQL/MongoDB persistence
- Authentication and role-based access
- Email notifications for onboarding milestones
- Calendar integration for mentor scheduling
