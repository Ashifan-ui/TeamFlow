# TeamFlow – Team Project & Task Management System

## Project Description
TeamFlow is a MERN stack application designed to help teams organize projects, assign tasks to members, and track task progress through a centralized dashboard.

## Features
- User registration and login.
- JWT-based authentication.
- Team creation and team member management through backend APIs.
- Task creation and assignment.
- View tasks assigned to individual members.
- Update task status.
- Role-based task permissions.
- MongoDB data storage.
- Dashboard with team and task statistics.

## Technologies Used
- **Frontend:** React.js, Vite, Axios, React Router, Lucide React
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JSON Web Token (JWT), bcryptjs
- **Testing:** Thunder Client, MongoDB Compass

## Project Structure
```text
TeamFlow/
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── services/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── .env
│   └── server.js
└── README.md
```

## Installation and Setup

### 1. Clone the repository
```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TeamFlow
```

### 2. Backend setup
```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/teamflow
JWT_SECRET=your_secure_random_secret
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend setup
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Open the local frontend URL displayed in the terminal.

## Testing
The following workflows were tested:
- User registration and login.
- Protected API access.
- Team creation and member addition.
- Task creation and assignment.
- Member viewing assigned tasks.
- Member updating task status.
- Unauthorized task modification and deletion restrictions.
- MongoDB task status updates.

## AI Development Experience – Code0
Document 3–5 actual Code0 activities here. For each activity, describe:
1. The development task.
2. How Code0 assisted.
3. What you independently verified.
4. The final outcome.

**Important:** Include only activities actually performed using Code0.

## Known Limitations
- The application currently uses a local MongoDB connection for development.
- A production deployment and live demo link are not yet included.

Activity 1: Backend Architecture Analysis

Tool: Code0

Task: Understand the TeamFlow backend architecture.

Code0 Assistance:
Analyzed server.js, database connection, API routes,
JWT middleware, controllers and Mongoose models.

Independent Verification:
Verified server setup, MongoDB connection and
JWT authentication middleware in the source files.

Outcome:
Understood the request flow from Express routes
to controllers and MongoDB models.

### Activity 2: Task Controller Code Review

**Tool:** Code0

**Task:** Review task creation, assignment, team membership, permissions, status updates and error handling.

**Code0 Assistance:**
Identified potential validation gaps, assignment edge cases, permission consistency concerns and error-handling improvements.

**Independent Verification:**
Reviewed the task controller logic and compared the findings with the existing implementation.

**Outcome:**
Identified areas for improving API validation and error handling. No code changes were made during this review.

## Project Links

- **GitHub Repository:** https://github.com/Ashifan-ui/TeamFlow
- **Live Demo:** Coming Soon
