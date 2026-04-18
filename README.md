# 🏨 Hostel Management System

A full-stack MERN application for managing hostel rooms, student registrations, and room allocations.

---

## 📋 Project Description

The Hostel Management System is a web-based application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). It provides two roles — **Admin** and **Student** — each with dedicated dashboards and features for managing hostel operations efficiently.

**Key capabilities:**
- JWT-based authentication with bcrypt password hashing
- Role-based access control (Admin / Student)
- Full CRUD for rooms (Admin)
- Room application and allocation workflow
- Real-time allocation status tracking for students
- Admin dashboard with live statistics

---

## 🗂️ Project Structure

```
hostel-management/
├── backend/
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── roomController.js
│   │   ├── allocationController.js
│   │   └── adminController.js
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   ├── Room.js
│   │   └── Allocation.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── roomRoutes.js
│   │   ├── allocationRoutes.js
│   │   └── adminRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── Layout.js
    │   │   ├── Sidebar.js
    │   │   └── PrivateRoute.js
    │   ├── context/
    │   │   └── AuthContext.js
    │   ├── pages/
    │   │   ├── AuthPage.js
    │   │   ├── AdminDashboard.js
    │   │   ├── AdminRooms.js
    │   │   ├── AdminAllocations.js
    │   │   ├── AdminStudents.js
    │   │   ├── StudentDashboard.js
    │   │   ├── StudentRooms.js
    │   │   └── MyAllocation.js
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.js
    │   ├── index.js
    │   └── index.css
    ├── .env.example
    └── package.json
```

---

## ⚙️ Tech Stack

| Layer      | Technology                        |
|------------|-----------------------------------|
| Frontend   | React.js, React Router, Axios     |
| Backend    | Node.js, Express.js               |
| Database   | MongoDB with Mongoose             |
| Auth       | JWT, bcryptjs                     |
| Styling    | Custom CSS (no UI framework)      |

---

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js v16+ installed
- MongoDB Atlas account (free tier is fine)
- Git installed

---

### Step 1: Clone or Extract the Project

```bash
# If using Git
git clone https://github.com/YOUR_USERNAME/hostel-management.git
cd hostel-management

# OR just extract the ZIP you downloaded
```

---

### Step 2: Set Up the Backend

```bash
cd backend
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Edit `.env` with your values:
```
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/hostel_db?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here_make_it_long
NODE_ENV=development
```

> **Get your MongoDB URI:**
> 1. Go to https://cloud.mongodb.com
> 2. Create a free cluster
> 3. Click Connect → Drivers → Copy the connection string
> 4. Replace `<username>` and `<password>` with your DB user credentials

Start the backend:
```bash
npm run dev
# Server runs on http://localhost:5000
```

---

### Step 3: Set Up the Frontend

Open a new terminal:
```bash
cd frontend
npm install
```

Create your `.env` file:
```bash
cp .env.example .env
```

Edit `.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm start
# App runs on http://localhost:3000
```

---

### Step 4: Test the App

1. Open http://localhost:3000
2. Register as **Admin** (select Admin role during signup)
3. Register as **Student** (select Student role)
4. Login as Admin → Add rooms → Review student applications
5. Login as Student → Browse rooms → Apply for a room

---

## 📡 API Endpoints Reference

### Auth
| Method | Endpoint              | Access  | Description       |
|--------|-----------------------|---------|-------------------|
| POST   | /api/auth/register    | Public  | Register user     |
| POST   | /api/auth/login       | Public  | Login user        |
| GET    | /api/auth/me          | Private | Get current user  |

### Rooms
| Method | Endpoint          | Access | Description      |
|--------|-------------------|--------|------------------|
| GET    | /api/rooms        | Private | Get all rooms   |
| GET    | /api/rooms/:id    | Private | Get one room    |
| POST   | /api/rooms        | Admin   | Create room     |
| PUT    | /api/rooms/:id    | Admin   | Update room     |
| DELETE | /api/rooms/:id    | Admin   | Delete room     |

### Allocations
| Method | Endpoint                  | Access  | Description               |
|--------|---------------------------|---------|---------------------------|
| POST   | /api/allocations/apply    | Student | Apply for a room          |
| GET    | /api/allocations/my       | Student | Get my applications       |
| GET    | /api/allocations          | Admin   | Get all applications      |
| PUT    | /api/allocations/:id      | Admin   | Approve/reject/vacate     |

### Admin
| Method | Endpoint                  | Access | Description         |
|--------|---------------------------|--------|---------------------|
| GET    | /api/admin/students       | Admin  | Get all students    |
| GET    | /api/admin/stats          | Admin  | Dashboard stats     |
| DELETE | /api/admin/students/:id   | Admin  | Delete a student    |

---

## 📤 GitHub Upload Steps

```bash
# Step 1: Initialize git in project root
cd hostel-management
git init

# Step 2: Create .gitignore in root
echo "node_modules/" >> .gitignore

# Step 3: Add all files
git add .

# Step 4: Commit
git commit -m "Initial commit: Hostel Management System (MERN)"

# Step 5: Create repo on GitHub (github.com → New Repository)
# Name it: hostel-management
# Keep it Public, no README (we have one)

# Step 6: Link and push
git remote add origin https://github.com/YOUR_USERNAME/hostel-management.git
git branch -M main
git push -u origin main
```

---

## ☁️ Deployment Guide

### Backend → Render (Free)

1. Go to https://render.com and sign up
2. Click **New → Web Service**
3. Connect your GitHub repo
4. Set Root Directory: `backend`
5. Build Command: `npm install`
6. Start Command: `node server.js`
7. Add Environment Variables:
   ```
   PORT=5000
   MONGO_URI=your_mongodb_uri
   JWT_SECRET=your_jwt_secret
   NODE_ENV=production
   CLIENT_URL=https://your-frontend.vercel.app
   ```
8. Click **Create Web Service**
9. Copy the deployed URL (e.g., `https://hostel-api.onrender.com`)

---

### Frontend → Vercel (Free)

1. Go to https://vercel.com and sign up
2. Click **New Project → Import from GitHub**
3. Select your repo
4. Set Root Directory: `frontend`
5. Framework Preset: **Create React App**
6. Add Environment Variable:
   ```
   REACT_APP_API_URL=https://hostel-api.onrender.com/api
   ```
7. Click **Deploy**
8. Your app is live at `https://hostel-management.vercel.app`

---

## 🧪 Default Test Flow

| Role    | Action                                      |
|---------|---------------------------------------------|
| Admin   | Register → Add rooms → View allocations     |
| Student | Register → Browse rooms → Apply → Check status |
| Admin   | Approve/reject student applications         |
| Student | View allocation details on dashboard        |

---

## 🛡️ Security Features

- Passwords hashed with **bcryptjs** (salt rounds: 10)
- JWT tokens expire in **30 days**
- Role-based middleware protects all sensitive routes
- Global 401 handler redirects expired sessions to login

---

## 📄 Project Description (for PDF submission)

**Project Title:** Hostel Management System

**Technology Stack:** MongoDB, Express.js, React.js, Node.js (MERN)

**Abstract:**  
The Hostel Management System is a role-based web application designed to digitize and streamline hostel administration. The system supports two user roles: Admin and Student. Admins can manage room inventory, review student applications, approve or reject allocations, and monitor hostel occupancy statistics. Students can browse available rooms, submit room applications, and track their allocation status in real time.

The backend is built with Node.js and Express.js, exposing a RESTful API secured with JWT authentication and bcrypt password hashing. MongoDB with Mongoose handles data persistence across three primary collections: Users, Rooms, and Allocations. The frontend is built with React.js, using React Router for navigation and Axios for API communication. The UI is fully responsive with a clean sidebar layout.

**Key Features:** User Authentication · Role-Based Access · Room CRUD · Application Workflow · Admin Dashboard Statistics · Responsive Design

---

*Built with ❤️ using the MERN Stack*
