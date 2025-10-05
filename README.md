# 📝 Task Manager - Fullstack Application

## ✨ Features

- 🔐 **Secure Authentication** - JWT-based user registration and login
- ✅ **Task Management** - Full CRUD operations (Create, Read, Update, Delete)
- 🔍 **Smart Filtering** - Filter tasks by status (All, Active, Completed)
- 📊 **Dashboard Statistics** - Real-time task statistics and progress tracking
- 📱 **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful interface built with Tailwind CSS
- 🔒 **Protected Routes** - Secure API endpoints with JWT middleware
- ⚡ **Real-time Updates** - Instant UI updates without page refresh
- 🛡️ **Error Handling** - Comprehensive error handling with user-friendly messages

## 🛠️ Tech Stack

### Frontend

- **React** 19.1 - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Fetch API** - HTTP client for API calls

### Backend

- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **bcryptjs** - Password hashing
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing
- **Morgan** - HTTP request logger

## 🚀 Quick Start

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/lovelymondays/test-viruma.git
cd fullstack-task-manager
```

### 2️⃣ Database Setup

**Start PostgreSQL** (if not already running):

```bash
# macOS (with Homebrew)
brew services start postgresql

# Ubuntu/Debian
sudo service postgresql start

# Windows
# Start PostgreSQL from Services or pgAdmin
```

**Create Database**:

```bash
# Option 1: Using psql
psql -U postgres
CREATE DATABASE taskmanager;
\q

# Option 2: Using createdb command
createdb -U postgres taskmanager
```

> **Note**: The application will automatically create the required tables on first run.

### 3️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Edit .env with your database credentials
# Use your favorite text editor (nano, vim, VSCode, etc.)
nano .env
```

**Configure `.env` file**:

```env
PORT=5000
NODE_ENV=development

# Update these with your PostgreSQL credentials
DB_USER=postgres
DB_HOST=localhost
DB_NAME=taskmanager
DB_PASSWORD=your_postgres_password
DB_PORT=5432

# Generate a strong secret key for JWT
JWT_SECRET=your-super-secret-jwt-key-change-this

FRONTEND_URL=http://localhost:5173
```

**Start Backend Server**:

```bash
npm run dev
```

✅ **Success indicators**:

- `Database connected successfully`
- `Database tables initialized successfully`
- `Server running on port 5000`

Test backend health:

```bash
curl http://localhost:5000/api/health
# Expected: {"status":"ok","timestamp":"..."}
```

### 4️⃣ Frontend Setup

Open a **new terminal window**:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
echo "VITE_API_URL=http://localhost:5000/api" > .env

# Start development server
npm run dev
```

✅ **Success**: Browser should automatically open to `http://localhost:5173`

### 5️⃣ Create Your First Account

1. Open `http://localhost:5173` in your browser
2. Click **"Don't have an account? Sign Up"**
3. Fill in the registration form:
   - **Name**: Your Name
   - **Email**: your@email.com
   - **Password**: password123 (min 6 characters)
4. Click **"Sign Up"**
5. You're in! Start creating tasks 🎉

## 📖 Usage Guide

### Creating Tasks

1. Click the **"Add Task"** button
2. Enter task title and description
3. Click **"Add"**

### Managing Tasks

- **Complete/Uncomplete**: Click the circle icon next to the task
- **Edit**: Click the pencil icon to modify task details
- **Delete**: Click the trash icon to remove a task

### Filtering Tasks

Use the filter buttons to view:

- **All**: Show all tasks
- **Active**: Show only incomplete tasks
- **Completed**: Show only completed tasks

### Dashboard Stats

View real-time statistics:

- Total tasks count
- Active tasks count
- Completed tasks count

## 🔌 API Documentation

### Authentication Endpoints

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User

```http
GET /api/auth/me
Authorization: Bearer YOUR_JWT_TOKEN
```

### Task Endpoints (All require authentication)

#### Get All Tasks

```http
GET /api/tasks
Authorization: Bearer YOUR_JWT_TOKEN

# Optional query parameters:
GET /api/tasks?completed=true
```

#### Get Single Task

```http
GET /api/tasks/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Create Task

```http
POST /api/tasks
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Complete project",
  "description": "Finish the fullstack assessment"
}
```

#### Update Task

```http
PUT /api/tasks/:id
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
  "title": "Updated title",
  "description": "Updated description",
  "completed": true
}
```

#### Delete Task

```http
DELETE /api/tasks/:id
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Toggle Task Completion

```http
PATCH /api/tasks/:id/toggle
Authorization: Bearer YOUR_JWT_TOKEN
```

## 📁 Project Structure

```
test-viruma/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js           # PostgreSQL connection
│   │   ├── middleware/
│   │   │   ├── auth.js               # JWT authentication
│   │   │   └── errorHandler.js       # Global error handler
│   │   ├── routes/
│   │   │   ├── auth.js               # Auth routes
│   │   │   └── tasks.js              # Task CRUD routes
│   │   └── server.js                 # Express server setup
│   ├── .env                          # Environment variables (create this)
│   ├── .env.example                  # Environment template
│   ├── .gitignore
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js                # API service layer
│   │   ├── App.jsx                   # Main component
│   │   ├── main.jsx                  # Entry point
│   │   └── index.css                 # Global styles
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── .env                          # Frontend env (create this)
│   ├── .gitignore
│   └── package.json
├── .gitignore
└── README.md
```

### Testing with cURL

**Register and Login**:

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'

# Login (save the token from response)
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

**Create and Manage Tasks**:

```bash
# Set your token
TOKEN="your_jwt_token_here"

# Create task
curl -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Test Task","description":"Testing API"}'

# Get all tasks
curl -X GET http://localhost:5000/api/tasks \
  -H "Authorization: Bearer $TOKEN"

# Update task (replace :id with actual task id)
curl -X PUT http://localhost:5000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"completed":true}'

# Delete task
curl -X DELETE http://localhost:5000/api/tasks/1 \
  -H "Authorization: Bearer $TOKEN"
```

## 🐛 Troubleshooting

### Backend Issues

**"Database connection error"**

- Verify PostgreSQL is running
- Check database credentials in `.env`
- Ensure database exists: `psql -U postgres -l`

**"Port 5000 already in use"**

```bash
# Find and kill process on port 5000
# Mac/Linux:
lsof -ti:5000 | xargs kill -9

# Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**"password authentication failed"**

```bash
# Reset PostgreSQL password
psql -U postgres
ALTER USER postgres PASSWORD 'newpassword';
\q
# Update .env with new password
```

### Database Issues

**Tables not created**

- Check backend logs for errors
- Manually create tables:

```sql
psql -U postgres -d taskmanager

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE tasks (
  id SERIAL PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT false,
  user_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
